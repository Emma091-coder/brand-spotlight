import React, { useState, useEffect } from 'react';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { useAuth } from '../hooks/useAuth';
import { collection, doc, setDoc, getDocs, deleteDoc, query, orderBy } from 'firebase/firestore';
import { posts as mockPosts, reviews as mockReviews } from '../data/mockData';
import { Trash2, Edit, X, Plus } from 'lucide-react';

export default function Admin() {
  const { user, isAdmin, loading } = useAuth();
  const [seeding, setSeeding] = useState(false);
  
  const [formType, setFormType] = useState<'posts' | 'reviews'>('posts');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [items, setItems] = useState<any[]>([]);
  const [isLoadingItems, setIsLoadingItems] = useState(false);

  const initialFormState = {
    title: '', slug: '', excerpt: '', content: '', category: '', 
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), 
    author: 'BrandSpotlight', imageUrl: '', featured: false, affiliateLink: ''
  };

  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch items whenever formType changes or after a successful operation
  const fetchItems = async () => {
    setIsLoadingItems(true);
    try {
      const q = query(collection(db, formType));
      const snapshot = await getDocs(q);
      const fetchedItems = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      // Sort by date descending
      fetchedItems.sort((a: any, b: any) => {
        const dateA = new Date(a.date).getTime() || 0;
        const dateB = new Date(b.date).getTime() || 0;
        return dateB - dateA;
      });
      setItems(fetchedItems);
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setIsLoadingItems(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchItems();
    }
  }, [isAdmin, formType]);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      if (result.user.email === 'okafore933@gmail.com') {
          await setDoc(doc(db, 'admins', result.user.uid), { email: result.user.email });
          window.location.reload();
      }
    } catch (error) {
      console.error(error);
      alert('Login failed');
    }
  };

  const seedData = async () => {
    if (!window.confirm("Are you sure you want to push mock data to Firebase?")) return;
    setSeeding(true);
    try {
      for (const p of mockPosts) await setDoc(doc(db, 'posts', p.id), p);
      for (const r of mockReviews) await setDoc(doc(db, 'reviews', r.id), r);
      alert('Mock data seeded successfully!');
      fetchItems();
    } catch (e: any) {
      console.error(e);
      alert('Failed: ' + e.message);
    }
    setSeeding(false);
  };

  const handleEdit = (item: any) => {
    setEditingId(item.id);
    // Simple HTML to plain text conversion for the form
    const plainContent = item.content.replace(/<\/p><p>/g, '\n').replace(/<\/?p>/g, '');
    setFormData({
      title: item.title,
      slug: item.slug,
      excerpt: item.excerpt,
      content: plainContent,
      category: item.category,
      date: item.date,
      author: item.author,
      imageUrl: item.imageUrl,
      featured: item.featured || false,
      affiliateLink: item.affiliateLink || ''
    });
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      await deleteDoc(doc(db, formType, id));
      alert('Deleted successfully');
      fetchItems();
    } catch (error: any) {
      alert('Delete failed: ' + error.message);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData(initialFormState);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const id = editingId || Date.now().toString();
      
      const payload: any = {
        title: formData.title,
        slug: formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        excerpt: formData.excerpt,
        content: `<p>${formData.content.replace(/\n/g, '</p><p>')}</p>`,
        category: formData.category,
        date: formData.date,
        author: formData.author,
        imageUrl: formData.imageUrl,
        featured: formData.featured,
        affiliateLink: formData.affiliateLink || ''
      };

      if (formType === 'reviews' && !editingId) {
        payload.rating = 5.0;
        payload.features = [];
        payload.pricing = 'See website for pricing';
        payload.pros = [];
        payload.cons = [];
        payload.verdict = payload.excerpt;
      } else if (formType === 'reviews' && editingId) {
        // Keep existing review fields if editing
        const existing = items.find(i => i.id === editingId);
        payload.rating = existing?.rating || 5.0;
        payload.features = existing?.features || [];
        payload.pricing = existing?.pricing || 'See website for pricing';
        payload.pros = existing?.pros || [];
        payload.cons = existing?.cons || [];
        payload.verdict = existing?.verdict || payload.excerpt;
      }

      await setDoc(doc(db, formType, id), payload);
      alert(editingId ? 'Updated successfully!' : 'Published successfully!');
      
      setFormData(initialFormState);
      setEditingId(null);
      fetchItems();
    } catch (error: any) {
      console.error(error);
      alert('Failed: ' + error.message);
    }
    setIsSubmitting(false);
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  if (!user) {
    return (
      <div className="max-w-md mx-auto p-10 text-center">
        <h1 className="text-2xl font-bold mb-6">Admin Login</h1>
        <button onClick={handleLogin} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Sign in with Google
        </button>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto p-10 text-center">
        <h1 className="text-xl font-bold mb-4">Access Denied</h1>
        <button onClick={() => signOut(auth)} className="text-blue-600 underline">Sign Out</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold text-slate-800">Admin Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-slate-600">{user.email}</span>
          <button onClick={() => signOut(auth)} className="text-slate-500 hover:text-slate-800 underline">Sign Out</button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-xl font-semibold">
            {editingId ? `Editing ${formType === 'posts' ? 'Post' : 'Review'}` : `Create New ${formType === 'posts' ? 'Blog Post' : 'Review'}`}
          </h2>
          <div className="flex items-center gap-2">
            <select 
              value={formType} 
              onChange={(e) => setFormType(e.target.value as any)}
              className="border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border text-sm"
              disabled={!!editingId}
            >
              <option value="posts">Blog Post</option>
              <option value="reviews">Product Review</option>
            </select>
            {editingId && (
              <button 
                onClick={cancelEdit}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 border border-slate-300 rounded-md bg-white transition"
              >
                <X size={16} /> Cancel
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <input type="text" required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Image URL (Logo/Banner)</label>
              <input type="url" required value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" placeholder="https://..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Affiliate Link (Optional)</label>
              <input type="url" value={formData.affiliateLink} onChange={e => setFormData({...formData, affiliateLink: e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Excerpt / Short Description</label>
            <textarea required value={formData.excerpt} onChange={e => setFormData({...formData, excerpt: e.target.value})} rows={2} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Content</label>
            <textarea required value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} rows={6} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" placeholder="Write your content here. Use enter for new paragraphs..."></textarea>
          </div>

          <div className="flex items-center">
            <input type="checkbox" id="featured" checked={formData.featured} onChange={e => setFormData({...formData, featured: e.target.checked})} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
            <label htmlFor="featured" className="ml-2 block text-sm text-gray-900">Featured Content</label>
          </div>

          <div className="pt-4">
            <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2">
              {isSubmitting ? 'Processing...' : editingId ? (
                <><Edit size={18} /> Update Content</>
              ) : (
                <><Plus size={18} /> Publish New Content</>
              )}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold mb-6">Manage Live {formType === 'posts' ? 'Posts' : 'Reviews'}</h2>
        
        {isLoadingItems ? (
          <div className="text-center py-10 text-slate-500">Loading items...</div>
        ) : items.length === 0 ? (
          <div className="text-center py-10 text-slate-500 border-2 border-dashed border-slate-200 rounded-xl">
            No {formType} found in database. 
            <button onClick={seedData} className="ml-2 text-blue-600 underline">Upload mock data?</button>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition">
                <div className="flex items-center gap-4 overflow-hidden">
                  <img src={item.imageUrl} alt="" className="w-12 h-12 rounded object-cover flex-shrink-0 bg-slate-100" />
                  <div className="truncate">
                    <h3 className="font-medium text-slate-900 truncate">{item.title}</h3>
                    <p className="text-xs text-slate-500">{item.date} • {item.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <button 
                    onClick={() => handleEdit(item)}
                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition"
                    title="Edit"
                  >
                    <Edit size={18} />
                  </button>
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="mt-10 pt-10 border-t border-slate-200 text-center">
        <button onClick={seedData} disabled={seeding} className="text-xs text-slate-400 hover:text-slate-600">
          Advanced: Force sync mock data to Firebase
        </button>
      </div>
    </div>
  );
}


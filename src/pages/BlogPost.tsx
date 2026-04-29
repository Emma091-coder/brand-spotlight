import { useParams, Link } from 'react-router-dom';
import { useData } from '../hooks/useData';
import { Button } from '../components/ui/button';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const { data: posts, loading } = useData('posts');
  const post = posts.find(p => p.slug === slug);

  if (loading) {
    return <div className="container mx-auto px-4 py-32 text-center">Loading article...</div>;
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h1 className="text-4xl font-bold tracking-tighter mb-4 text-zinc-950">Article Not Found</h1>
        <p className="text-zinc-500 mb-8">The content you're looking for doesn't exist or has been moved.</p>
        <Button asChild className="rounded-full">
          <Link to="/blog">Return to Blog</Link>
        </Button>
      </div>
    );
  }

  return (
    <article className="pb-32 bg-white">
      {/* Editorial Header */}
      <header className="pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <Link to="/blog" className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-950 mb-10 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Articles
          </Link>
          
          <div className="flex items-center gap-3 mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-950">{post.category}</span>
            <span className="w-1 h-1 rounded-full bg-zinc-300"></span>
            <time className="text-sm text-zinc-500">{post.date}</time>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-zinc-950 mb-8 leading-[1.1] text-balance">
            {post.title}
          </h1>
          
          <div className="flex items-center gap-3 border-t border-zinc-200/60 pt-6">
            <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-sm font-bold text-zinc-950 border border-zinc-200/60">
              {post.author.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-950">{post.author}</p>
              <p className="text-xs text-zinc-500">Editor</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="aspect-[21/9] overflow-hidden rounded-3xl mb-16 bg-zinc-100 border border-zinc-200/60">
          <img 
            src={post.imageUrl} 
            alt={post.title} 
            className="w-full h-full object-cover filter grayscale-[10%]"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-16 max-w-5xl mx-auto">
          <div className="prose prose-zinc prose-lg max-w-none">
            {/* Disclaimer */}
            <div className="bg-zinc-50 border border-zinc-200/60 rounded-2xl p-5 mb-10 text-sm text-zinc-500">
              <strong className="text-zinc-950 font-semibold">Disclosure:</strong> This post may contain affiliate links. If you click through and make a purchase, we may earn a commission at no additional cost to you.
            </div>

            <div dangerouslySetInnerHTML={{ __html: post.content }} />

            {/* Pros and Cons */}
            {(post.pros || post.cons) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-16 not-prose">
                {post.pros && (
                  <div className="bg-zinc-50 border border-zinc-200/60 rounded-3xl p-8">
                    <h3 className="text-lg font-bold text-zinc-950 mb-6 flex items-center">
                      <CheckCircle2 className="mr-3 h-5 w-5 text-zinc-950" /> Advantages
                    </h3>
                    <ul className="space-y-4">
                      {post.pros.map((pro, i) => (
                        <li key={i} className="flex items-start text-zinc-600 text-sm leading-relaxed">
                          <span className="mr-3 mt-2 w-1.5 h-1.5 rounded-full bg-zinc-950 shrink-0" />
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {post.cons && (
                  <div className="bg-white border border-zinc-200/60 rounded-3xl p-8">
                    <h3 className="text-lg font-bold text-zinc-950 mb-6 flex items-center">
                      <XCircle className="mr-3 h-5 w-5 text-zinc-400" /> Limitations
                    </h3>
                    <ul className="space-y-4">
                      {post.cons.map((con, i) => (
                        <li key={i} className="flex items-start text-zinc-600 text-sm leading-relaxed">
                          <span className="mr-3 mt-2 w-1.5 h-1.5 rounded-full bg-zinc-300 shrink-0" />
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* CTA */}
            {post.affiliateLink && (
              <div className="mt-16 p-10 bg-zinc-950 rounded-3xl text-center not-prose">
                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Ready to get started?</h3>
                <p className="text-zinc-400 mb-8 max-w-md mx-auto">Try out the tools mentioned in this article and see the difference for yourself.</p>
                <Button size="lg" asChild className="w-full sm:w-auto rounded-full bg-white text-zinc-950 hover:bg-zinc-200 h-12 px-8">
                  <a href={post.affiliateLink} target="_blank" rel="noopener noreferrer">
                    Visit Website
                  </a>
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <h4 className="font-bold text-zinc-950 mb-6 text-sm uppercase tracking-widest">Contents</h4>
              <ul className="space-y-4 text-sm text-zinc-500 font-medium border-l border-zinc-200/60 pl-4">
                <li><a href="#" className="hover:text-zinc-950 transition-colors">Introduction</a></li>
                <li><a href="#" className="hover:text-zinc-950 transition-colors">Key Features</a></li>
                <li><a href="#" className="hover:text-zinc-950 transition-colors">Pros & Cons</a></li>
                <li><a href="#" className="hover:text-zinc-950 transition-colors">Conclusion</a></li>
              </ul>

              {post.affiliateLink && (
                <div className="mt-12 p-6 bg-zinc-50 border border-zinc-200/60 rounded-3xl">
                  <h4 className="font-bold text-zinc-950 mb-2 tracking-tight">Featured Tool</h4>
                  <p className="text-sm text-zinc-500 mb-6 leading-relaxed">Get started today with our recommended solution.</p>
                  <Button className="w-full rounded-full" asChild>
                    <a href={post.affiliateLink} target="_blank" rel="noopener noreferrer">
                      Try it now
                    </a>
                  </Button>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

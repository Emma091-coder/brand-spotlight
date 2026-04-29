import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { posts as fallbackPosts, reviews as fallbackReviews } from '../data/mockData';

export function useData(collectionName: 'posts' | 'reviews') {
  const [data, setData] = useState<any[]>(collectionName === 'posts' ? fallbackPosts : fallbackReviews);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, collectionName));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const fetchedData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        // Sort by date descending
        fetchedItemsSort(fetchedData);
        setData(fetchedData);
      }
      setLoading(false);
    }, (error) => {
      console.error(`Failed to fetch ${collectionName}, falling back to mock`, error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [collectionName]);

  return { data, loading };
}

function fetchedItemsSort(items: any[]) {
  items.sort((a: any, b: any) => {
    const dateA = new Date(a.date).getTime() || 0;
    const dateB = new Date(b.date).getTime() || 0;
    return dateB - dateA;
  });
}

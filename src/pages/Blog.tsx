import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/badge';
import { categories } from '../data/mockData';
import { useData } from '../hooks/useData';
import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const { data: posts, loading } = useData('posts');

  const filteredPosts = activeCategory 
    ? posts.filter(post => post.category === activeCategory)
    : posts;

  return (
    <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 border-b border-zinc-200/60 pb-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-zinc-950 mb-4">Insights & Guides</h1>
          <p className="text-lg text-zinc-500 text-balance">
            Expert strategies, software reviews, and actionable advice to help you scale your business.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Badge 
            variant={activeCategory === null ? "default" : "outline"}
            className="cursor-pointer text-sm py-1.5 px-4 rounded-full transition-all"
            onClick={() => setActiveCategory(null)}
          >
            All
          </Badge>
          {categories.map(category => (
            <Badge 
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              className="cursor-pointer text-sm py-1.5 px-4 rounded-full transition-all"
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredPosts.map((post, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={post.id}
          >
            <Link to={`/blog/${post.slug}`} className="group flex flex-col h-full">
              <div className="aspect-[16/10] overflow-hidden rounded-3xl mb-6 bg-zinc-100 border border-zinc-200/60">
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{post.category}</span>
                  <span className="w-1 h-1 rounded-full bg-zinc-300"></span>
                  <span className="text-xs text-zinc-400">{post.date}</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3 group-hover:text-zinc-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-zinc-500 mb-4 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="mt-auto flex items-center text-sm font-medium text-zinc-950 group-hover:text-zinc-600 transition-colors">
                  Read article <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

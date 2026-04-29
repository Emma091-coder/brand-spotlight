import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { useData } from '../hooks/useData';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Reviews() {
  const { data: reviews, loading } = useData('reviews');

  return (
    <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
      <div className="mb-16 border-b border-zinc-200/60 pb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-zinc-950 mb-4">Software Reviews</h1>
        <p className="text-lg text-zinc-500 max-w-2xl text-balance">
          In-depth, unbiased evaluations of the tools that power modern businesses.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {reviews.map((review, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={review.id} 
            className="group bg-white rounded-3xl border border-zinc-200/60 p-4 sm:p-6 flex flex-col sm:flex-row gap-6 hover:shadow-xl hover:shadow-zinc-200/20 transition-all duration-300"
          >
            <div className="sm:w-2/5 aspect-[4/3] sm:aspect-square overflow-hidden rounded-2xl shrink-0 bg-zinc-100">
              <img 
                src={review.imageUrl} 
                alt={review.title} 
                className="w-full h-full object-cover filter grayscale-[30%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col flex-1 py-2">
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="secondary" className="bg-zinc-100 text-zinc-600 hover:bg-zinc-200 border-transparent rounded-full px-3">
                  {review.category}
                </Badge>
                <div className="flex items-center text-zinc-950 text-sm font-bold">
                  <Star className="h-3.5 w-3.5 fill-zinc-950 mr-1" />
                  {review.rating}
                </div>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-zinc-950 mb-2 line-clamp-2 group-hover:text-zinc-600 transition-colors">
                <Link to={`/reviews/${review.slug}`}>
                  {review.title}
                </Link>
              </h3>
              <p className="text-zinc-500 mb-6 line-clamp-2 text-sm leading-relaxed">
                {review.excerpt}
              </p>
              <div className="mt-auto flex items-center gap-3">
                <Button asChild className="flex-1 rounded-xl bg-zinc-950 hover:bg-zinc-800">
                  <Link to={`/reviews/${review.slug}`}>Read Review</Link>
                </Button>
                {review.affiliateLink && (
                  <Button variant="outline" className="flex-1 rounded-xl" asChild>
                    <a href={review.affiliateLink} target="_blank" rel="noopener noreferrer">Visit Site</a>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

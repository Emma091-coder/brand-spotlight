import { Link } from 'react-router-dom';
import { ArrowRight, Star, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useData } from '../hooks/useData';
import { motion } from 'motion/react';

export default function Home() {
  const { data: posts, loading: postsLoading } = useData('posts');
  const { data: reviews, loading: reviewsLoading } = useData('reviews');
  
  const featuredPosts = posts.filter(post => post.featured);
  const trendingReviews = reviews.slice(0, 4);

  return (
    <>
      <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-zinc-200/60 pt-24 pb-32 md:pt-32 md:pb-40">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="secondary" className="mb-8 px-3 py-1 rounded-full border-zinc-200/60 bg-zinc-50 text-zinc-600">
              <TrendingUp className="w-3 h-3 mr-2 inline-block" />
              Trusted by 10,000+ professionals
            </Badge>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tighter max-w-5xl mb-6 text-balance leading-[1.05]"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-950 via-zinc-800 to-zinc-600">
              Discover the tools that
            </span>
            <br className="hidden md:block" />
            <span className="text-zinc-400"> power top brands.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-500 max-w-2xl mb-10 text-balance"
          >
            In-depth reviews, expert guides, and exclusive deals on the software and services you need to scale your business.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Button size="lg" className="rounded-full px-8 h-12 text-base" asChild>
              <Link to="/reviews">Explore Reviews</Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base" asChild>
              <Link to="/blog">Read Articles</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Trending Reviews */}
      <section className="py-24 bg-zinc-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-zinc-950 mb-3">Trending Reviews</h2>
              <p className="text-zinc-500">The most popular software evaluations this week.</p>
            </div>
            <Button variant="ghost" className="hidden sm:flex text-zinc-600 hover:text-zinc-950" asChild>
              <Link to="/reviews">View all <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {trendingReviews.map((review, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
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
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-24 bg-white border-t border-zinc-200/60">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-zinc-950 mb-3">Latest Insights</h2>
              <p className="text-zinc-500">Expert guides and strategies for modern businesses.</p>
            </div>
            <Button variant="ghost" className="hidden sm:flex text-zinc-600 hover:text-zinc-950" asChild>
              <Link to="/blog">View all <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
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
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-zinc-950 text-zinc-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6 text-balance">
              Stay ahead of the curve.
            </h2>
            <p className="text-lg text-zinc-400 mb-10 max-w-xl mx-auto text-balance">
              Join 50,000+ professionals who receive our weekly insights, reviews, and exclusive software deals.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 px-5 py-4 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-50 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 transition-all"
                required
              />
              <Button type="submit" size="lg" className="rounded-full px-8 bg-white text-zinc-950 hover:bg-zinc-200 h-auto py-4 sm:py-0">
                Subscribe
              </Button>
            </form>
            <p className="text-xs text-zinc-600 mt-6">
              No spam. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}

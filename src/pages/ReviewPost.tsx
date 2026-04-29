import { useParams, Link } from 'react-router-dom';
import { useData } from '../hooks/useData';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { ArrowLeft, CheckCircle2, XCircle, Star, ExternalLink } from 'lucide-react';

export default function ReviewPost() {
  const { slug } = useParams<{ slug: string }>();
  const { data: reviews, loading } = useData('reviews');
  const review = reviews.find(r => r.slug === slug);

  if (loading) {
    return <div className="container mx-auto px-4 py-32 text-center">Loading review...</div>;
  }

  if (!review) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h1 className="text-4xl font-bold tracking-tighter mb-4 text-zinc-950">Review Not Found</h1>
        <p className="text-zinc-500 mb-8">The content you're looking for doesn't exist or has been moved.</p>
        <Button asChild className="rounded-full">
          <Link to="/reviews">Return to Reviews</Link>
        </Button>
      </div>
    );
  }

  return (
    <article className="pb-32 bg-white">
      {/* Editorial Header */}
      <header className="pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <Link to="/reviews" className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-950 mb-10 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Reviews
          </Link>
          
          <div className="flex items-center gap-4 mb-8">
            <Badge className="bg-zinc-100 text-zinc-600 border-transparent rounded-full px-4 py-1.5">
              {review.category}
            </Badge>
            <div className="flex items-center text-zinc-950 font-bold bg-zinc-50 px-3 py-1.5 rounded-full border border-zinc-200/60 text-sm">
              <Star className="h-4 w-4 fill-zinc-950 mr-2" />
              {review.rating} / 5
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-zinc-950 mb-8 leading-[1.1] text-balance">
            {review.title}
          </h1>
          
          <p className="text-xl text-zinc-500 mb-10 max-w-2xl leading-relaxed text-balance">
            {review.excerpt}
          </p>
          
          {review.affiliateLink && (
            <div className="flex items-center gap-4 border-t border-zinc-200/60 pt-8">
              <Button size="lg" className="rounded-full px-8 h-12 bg-zinc-950 text-white hover:bg-zinc-800" asChild>
                <a href={review.affiliateLink} target="_blank" rel="noopener noreferrer">
                  Visit Website <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <span className="text-sm text-zinc-400 font-medium">Official Partner</span>
            </div>
          )}
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="aspect-[21/9] overflow-hidden rounded-3xl mb-16 bg-zinc-100 border border-zinc-200/60">
          <img 
            src={review.imageUrl} 
            alt={review.title} 
            className="w-full h-full object-cover filter grayscale-[10%]"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-16 max-w-5xl mx-auto">
          <div className="prose prose-zinc prose-lg max-w-none">
            {/* Disclaimer */}
            <div className="bg-zinc-50 border border-zinc-200/60 rounded-2xl p-5 mb-10 text-sm text-zinc-500">
              <strong className="text-zinc-950 font-semibold">Disclosure:</strong> This post may contain affiliate links. If you click through and make a purchase, we may earn a commission at no additional cost to you.
            </div>

            <div dangerouslySetInnerHTML={{ __html: review.content }} />

            {/* Features & Pricing */}
            <div className="my-16 not-prose">
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-8">Key Features</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                {review.features.map((feature, i) => (
                  <li key={i} className="flex items-center bg-zinc-50 p-5 rounded-2xl border border-zinc-200/60">
                    <CheckCircle2 className="h-5 w-5 text-zinc-950 mr-4 shrink-0" />
                    <span className="text-zinc-700 font-medium text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-6">Pricing</h2>
              <div className="bg-white p-8 rounded-3xl border border-zinc-200/60 shadow-sm">
                <p className="text-zinc-700 text-lg leading-relaxed">{review.pricing}</p>
              </div>
            </div>

            {/* Pros and Cons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-16 not-prose">
              {review.pros && (
                <div className="bg-zinc-50 border border-zinc-200/60 rounded-3xl p-8">
                  <h3 className="text-lg font-bold text-zinc-950 mb-6 flex items-center">
                    <CheckCircle2 className="mr-3 h-5 w-5 text-zinc-950" /> Advantages
                  </h3>
                  <ul className="space-y-4">
                    {review.pros.map((pro, i) => (
                      <li key={i} className="flex items-start text-zinc-600 text-sm leading-relaxed">
                        <span className="mr-3 mt-2 w-1.5 h-1.5 rounded-full bg-zinc-950 shrink-0" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {review.cons && (
                <div className="bg-white border border-zinc-200/60 rounded-3xl p-8">
                  <h3 className="text-lg font-bold text-zinc-950 mb-6 flex items-center">
                    <XCircle className="mr-3 h-5 w-5 text-zinc-400" /> Limitations
                  </h3>
                  <ul className="space-y-4">
                    {review.cons.map((con, i) => (
                      <li key={i} className="flex items-start text-zinc-600 text-sm leading-relaxed">
                        <span className="mr-3 mt-2 w-1.5 h-1.5 rounded-full bg-zinc-300 shrink-0" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Final Verdict */}
            <div className="my-16 p-10 bg-zinc-950 rounded-3xl not-prose">
              <h2 className="text-3xl font-bold tracking-tight text-white mb-6">Final Verdict</h2>
              <p className="text-lg text-zinc-400 mb-10 leading-relaxed text-balance">{review.verdict}</p>
              {review.affiliateLink && (
                <Button size="lg" className="w-full sm:w-auto rounded-full bg-white text-zinc-950 hover:bg-zinc-200 h-12 px-8" asChild>
                  <a href={review.affiliateLink} target="_blank" rel="noopener noreferrer">
                    Get Started Now
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-8">
              <div className="p-8 bg-zinc-50 border border-zinc-200/60 rounded-3xl">
                <h4 className="font-bold tracking-tight text-zinc-950 mb-6 text-lg">Review Summary</h4>
                
                <div className="flex items-center justify-between mb-6 pb-6 border-b border-zinc-200">
                  <span className="text-zinc-500 font-medium text-sm">Overall Rating</span>
                  <div className="flex items-center text-zinc-950 font-bold text-lg">
                    <Star className="h-5 w-5 fill-zinc-950 mr-2" />
                    {review.rating} / 5
                  </div>
                </div>
                
                <div className="mb-8">
                  <span className="block text-zinc-500 font-medium text-sm mb-2">Starting Price</span>
                  <span className="font-bold tracking-tight text-zinc-950 text-xl">{review.pricing.split('.')[0]}</span>
                </div>
                
                {review.affiliateLink && (
                  <Button className="w-full rounded-full h-12 text-base" asChild>
                    <a href={review.affiliateLink} target="_blank" rel="noopener noreferrer">
                      Visit Website
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 font-sans text-zinc-950 selection:bg-zinc-200">
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200/60 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold tracking-tighter text-zinc-950">BrandSpotlight</span>
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <Link to="/" className="text-zinc-500 hover:text-zinc-950 transition-colors">Home</Link>
            <Link to="/blog" className="text-zinc-500 hover:text-zinc-950 transition-colors">Blog</Link>
            <Link to="/reviews" className="text-zinc-500 hover:text-zinc-950 transition-colors">Reviews</Link>
            <Link to="/about" className="text-zinc-500 hover:text-zinc-950 transition-colors">About</Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-zinc-950">
              <Search className="h-4 w-4" />
            </Button>
            <Button className="rounded-full px-6">Subscribe</Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-zinc-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-zinc-200/60 bg-white overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4 flex flex-col">
                <Link to="/" className="text-sm font-medium text-zinc-600 hover:text-zinc-950">Home</Link>
                <Link to="/blog" className="text-sm font-medium text-zinc-600 hover:text-zinc-950">Blog</Link>
                <Link to="/reviews" className="text-sm font-medium text-zinc-600 hover:text-zinc-950">Reviews</Link>
                <Link to="/about" className="text-sm font-medium text-zinc-600 hover:text-zinc-950">About</Link>
                <Link to="/contact" className="text-sm font-medium text-zinc-600 hover:text-zinc-950">Contact</Link>
                <Button className="w-full mt-4 rounded-full">Subscribe</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-zinc-200/60 pt-16 pb-8">
        <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold tracking-tighter text-zinc-950">BrandSpotlight</span>
            </Link>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
              The definitive source for professional software reviews, business tools, and industry insights.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-zinc-950 mb-4 text-sm tracking-tight">Platform</h4>
            <ul className="space-y-3 text-sm text-zinc-500">
              <li><Link to="/blog" className="hover:text-zinc-950 transition-colors">Articles</Link></li>
              <li><Link to="/reviews" className="hover:text-zinc-950 transition-colors">Reviews</Link></li>
              <li><Link to="/about" className="hover:text-zinc-950 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-zinc-950 transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-zinc-950 mb-4 text-sm tracking-tight">Legal</h4>
            <ul className="space-y-3 text-sm text-zinc-500">
              <li><Link to="/privacy" className="hover:text-zinc-950 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/disclosure" className="hover:text-zinc-950 transition-colors">Affiliate Disclosure</Link></li>
              <li><Link to="/admin" className="hover:text-zinc-950 transition-colors">Admin Login</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-zinc-950 mb-4 text-sm tracking-tight">Stay Updated</h4>
            <p className="text-sm text-zinc-500 mb-4">Get the latest reviews delivered weekly.</p>
            <form className="flex flex-col space-y-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all"
              />
              <Button type="submit" className="w-full rounded-lg">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="container mx-auto px-4 md:px-6 mt-16 pt-8 border-t border-zinc-200/60 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>&copy; {new Date().getFullYear()} BrandSpotlight. All rights reserved.</p>
          <p>Designed for professionals.</p>
        </div>
      </footer>
    </div>
  );
}

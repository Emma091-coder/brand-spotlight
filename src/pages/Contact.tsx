import { Button } from '../components/ui/button';

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-4">Contact Us</h1>
      <p className="text-lg text-slate-600 mb-8">
        Have a question or want to suggest a tool for us to review? We'd love to hear from you.
      </p>
      
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="firstName" className="text-sm font-medium text-slate-900">First Name</label>
            <input 
              type="text" 
              id="firstName" 
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="lastName" className="text-sm font-medium text-slate-900">Last Name</label>
            <input 
              type="text" 
              id="lastName" 
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-slate-900">Email Address</label>
          <input 
            type="email" 
            id="email" 
            className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>
        
        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium text-slate-900">Message</label>
          <textarea 
            id="message" 
            rows={5}
            className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            required
          ></textarea>
        </div>
        
        <Button type="submit" size="lg" className="w-full sm:w-auto">Send Message</Button>
      </form>
    </div>
  );
}

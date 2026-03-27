import { useState } from 'react';

export function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  return (
    <div className="min-h-[calc(100vh-60px)] flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-white mb-4 text-center">Contact Us</h1>
        <p className="text-[#E8E0F0] text-center mb-8">We'd love to hear from you</p>
        
        <form className="space-y-4">
          <div>
            <label className="block text-sm text-[#E8E0F0] mb-2">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-[#220A3E] border border-[#2D0F4A] rounded-lg text-white input-focus transition-all"
              placeholder="Your name"
            />
          </div>
          
          <div>
            <label className="block text-sm text-[#E8E0F0] mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-[#220A3E] border border-[#2D0F4A] rounded-lg text-white input-focus transition-all"
              placeholder="your@email.com"
            />
          </div>
          
          <div>
            <label className="block text-sm text-[#E8E0F0] mb-2">Message</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={5}
              className="w-full px-4 py-3 bg-[#220A3E] border border-[#2D0F4A] rounded-lg text-white input-focus transition-all resize-none"
              placeholder="Your message..."
            />
          </div>
          
          <button
            type="submit"
            className="w-full py-3 bg-[#C9A84C] hover:bg-[#D4B865] text-[#1A0530] font-semibold rounded-lg transition-colors"
          >
            Send Message
          </button>
        </form>
        
        <div className="mt-8 w-16 h-1 bg-[#C9A84C] mx-auto rounded-full" />
      </div>
    </div>
  );
}

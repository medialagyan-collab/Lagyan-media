import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="text-2xl font-bold tracking-tighter text-white block mb-6">
              LAGYAN<span className="text-brand-500">MEDIA</span>
            </a>
            <p className="text-slate-500 leading-relaxed mb-6">
              Your partner in digital transformation. We build brands that matter.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="text-slate-500 hover:text-brand-400 transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-slate-500 hover:text-brand-400 transition-colors text-sm">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              {['Web Development', 'Digital Marketing', 'Branding', 'Automation'].map((s) => (
                <li key={s}>
                  <a href="#" className="text-slate-500 hover:text-brand-400 transition-colors text-sm">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter (Simplified) */}
          <div>
            <h4 className="text-white font-bold mb-6">Stay Updated</h4>
            <p className="text-slate-500 text-sm mb-4">Subscribe to our newsletter for the latest tech trends.</p>
            <form 
              className="flex" 
              action="https://formspree.io/f/xnnevbnk" 
              method="POST"
            >
              <input 
                type="email" 
                name="email"
                placeholder="Email address"
                required
                className="bg-slate-900 border border-slate-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:border-brand-500 w-full text-sm"
              />
              <button type="submit" className="bg-brand-600 px-4 py-2 rounded-r-lg text-white hover:bg-brand-500 transition-colors">
                Go
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-sm">
            © {new Date().getFullYear()} Lagyan Media. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-slate-600 text-sm">
            <span>Made with</span>
            <Heart size={14} className="text-red-500 fill-red-500" />
            <span>in Digital Space</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
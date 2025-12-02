import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-900/10 blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Let's Work Together</h2>
          <p className="text-slate-400 text-lg">
            Have a project in mind? Fill out the form below and our team will get back to you within 24 hours.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="w-full lg:w-1/3 space-y-8">
             <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800">
               <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
               
               <div className="space-y-6">
                 <div className="flex items-start gap-4">
                   <div className="p-3 bg-slate-900 rounded-lg text-brand-400">
                     <Mail size={24} />
                   </div>
                   <div>
                     <p className="text-sm text-slate-500 mb-1">Email Us</p>
                     <a href="mailto:lagyanmedia@outlook.com" className="text-white hover:text-brand-400 transition-colors">lagyanmedia@outlook.com</a>
                   </div>
                 </div>

                 <div className="flex items-start gap-4">
                   <div className="p-3 bg-slate-900 rounded-lg text-brand-400">
                     <Phone size={24} />
                   </div>
                   <div>
                     <p className="text-sm text-slate-500 mb-1">Call Us</p>
                     <a href="tel:+918930174104" className="text-white hover:text-brand-400 transition-colors">+91 89301 74104</a>
                   </div>
                 </div>

                 <div className="flex items-start gap-4">
                   <div className="p-3 bg-slate-900 rounded-lg text-brand-400">
                     <MapPin size={24} />
                   </div>
                   <div>
                     <p className="text-sm text-slate-500 mb-1">Visit Us</p>
                     <p className="text-white">32/22 Sector 14 Part 2 Karnal, Near Gurudwara</p>
                   </div>
                 </div>
               </div>
             </div>
          </div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/3 bg-slate-950 p-8 md:p-10 rounded-2xl border border-slate-800"
          >
            <form 
              className="space-y-6" 
              action="https://formspree.io/f/xnnevbnk" 
              method="POST"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="John Doe"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-400 mb-2">Subject</label>
                <select 
                  id="subject" 
                  name="subject"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors appearance-none"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Branding">Branding</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-600 text-white font-bold py-4 rounded-lg hover:bg-brand-500 transition-all flex items-center justify-center gap-2 group"
              >
                <span>Send Message</span>
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
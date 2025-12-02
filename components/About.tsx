import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-square lg:aspect-[4/3] shadow-2xl border border-slate-800">
               <img 
                 src="https://picsum.photos/800/800?grayscale" 
                 alt="Our Team" 
                 className="object-cover w-full h-full"
               />
               <div className="absolute inset-0 bg-brand-900/30 mix-blend-multiply" />
            </div>
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -right-6 bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-xl hidden md:block">
              <p className="text-4xl font-bold text-brand-400">5+</p>
              <p className="text-sm text-slate-400">Years Experience</p>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Empowering Business Through Innovation
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              At Lagyan Media, we are more than just a digital agency. We are your strategic growth partners. Founded on the belief that technology should simplify business, we craft bespoke solutions that drive tangible results.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                'Client-Centric Approach',
                'Data-Driven Strategies',
                'Agile Development Methodology',
                '24/7 Dedicated Support'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="text-brand-500 flex-shrink-0" size={20} />
                  <span className="text-slate-300 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-block px-8 py-3 text-sm font-bold text-brand-950 bg-white rounded-lg hover:bg-slate-200 transition-colors"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
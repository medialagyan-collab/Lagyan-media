import React from 'react';
import { PORTFOLIO, TESTIMONIALS } from '../constants';
import { motion } from 'framer-motion';
import { Quote, ExternalLink, ArrowRight } from 'lucide-react';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        {/* Portfolio Section */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Selected Works
              </h2>
              <p className="text-slate-400 text-lg max-w-xl">
                A showcase of our recent projects driving growth and engagement.
              </p>
            </div>
            <a href="#contact" className="hidden md:inline-block text-brand-400 font-semibold hover:text-brand-300 transition-colors mt-4 md:mt-0">
              Start Your Project &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO.map((item, index) => {
              const hasLink = !!item.link;
              const linkHref = item.link || '#contact';
              const linkTarget = hasLink ? "_blank" : "_self";

              const CardContent = () => (
                <>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-8">
                    <span className="text-brand-400 font-medium mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                      {item.category}
                    </span>
                    <div className="flex items-center justify-between transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                       <h3 className="text-2xl font-bold text-white">
                        {item.title}
                      </h3>
                      {hasLink ? (
                        <ExternalLink size={20} className="text-white opacity-80" />
                      ) : (
                        <ArrowRight size={20} className="text-white opacity-80" />
                      )}
                    </div>
                  </div>
                </>
              );

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer shadow-xl"
                >
                  <a 
                    href={linkHref} 
                    target={linkTarget} 
                    rel={hasLink ? "noopener noreferrer" : undefined} 
                    className="block w-full h-full"
                  >
                    <CardContent />
                  </a>
                </motion.div>
              );
            })}
          </div>
          
          <div className="mt-8 text-center md:hidden">
             <a href="#contact" className="text-brand-400 font-semibold hover:text-brand-300 transition-colors">
              Start Your Project &rarr;
            </a>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-16">
            What Our Clients Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, index) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-950 p-8 rounded-2xl border border-slate-800 relative"
              >
                <Quote className="absolute top-8 right-8 text-slate-800" size={40} />
                <p className="text-slate-300 mb-6 leading-relaxed relative z-10">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-500/20"
                  />
                  <div>
                    <h4 className="font-bold text-white text-sm">{t.name}</h4>
                    <span className="text-slate-500 text-xs block">{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
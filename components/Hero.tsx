import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center">
        {/* Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left mb-12 md:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-brand-900/50 border border-brand-700/50 text-brand-300 text-xs font-semibold tracking-wide uppercase mb-6">
              Digital Agency
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
              We Craft <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-400">
                Digital Experiences
              </span>
            </h1>
            <p className="text-lg text-slate-400 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
              Lagyan Media helps forward-thinking brands scale through cutting-edge web development, marketing strategies, and intelligent automation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-brand-600 rounded-lg hover:bg-brand-500 transition-all hover:scale-105 active:scale-95"
              >
                Start a Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-transparent border border-slate-700 rounded-lg hover:bg-slate-800 transition-all"
              >
                View Portfolio
              </a>
            </div>
          </motion.div>
        </div>

        {/* Visual Content / Images */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px]">
              
               {/* Background Image (Bottom Left) */}
               <div className="absolute bottom-0 left-0 w-3/4 h-3/4 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl z-0 transform -rotate-6 hover:rotate-0 transition-transform duration-500">
                  <div className="absolute inset-0 bg-brand-900/40 mix-blend-multiply z-10" />
                  <img 
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" 
                    alt="Digital Tech" 
                    className="object-cover w-full h-full"
                  />
               </div>

               {/* Foreground Image (Top Right) */}
               <div className="absolute top-0 right-0 w-3/4 h-3/4 rounded-2xl overflow-hidden border border-slate-600 shadow-[0_20px_50px_rgba(8,_112,_184,_0.3)] z-10 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800" 
                    alt="Team Collaboration" 
                    className="object-cover w-full h-full"
                  />
                  {/* Overlay Gradient for Text Readability if needed, or just gloss */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/20 to-transparent" />
               </div>

               {/* Floating Badge */}
               <div className="absolute bottom-[20%] right-[-5%] z-20 bg-slate-900/90 backdrop-blur-md p-4 rounded-xl border border-slate-700/50 shadow-xl hidden md:block animate-bounce-slow">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <div>
                      <p className="text-white font-bold text-xs">System Active</p>
                      <p className="text-slate-400 text-[10px]">Optimizing Growth</p>
                    </div>
                  </div>
               </div>

            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-slate-500"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;
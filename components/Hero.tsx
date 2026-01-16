import React from 'react';
import { Button } from './ui/Button';
import { ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-navy-950">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/aom-build-website-images/1.jpg"
          alt="Modern Extension Interior"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/30"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-sm text-accent-400 text-xs font-bold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
              Southampton & Hampshire Leading Builder
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight font-heading">
              Run your build like a <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">project, not a gamble.</span>
            </h1>

            <p className="text-lg md:text-2xl text-slate-300 mb-10 leading-relaxed font-light max-w-2xl">
              Fixed-scope builds, clear timelines, and daily site management across Hampshire.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <Button size="lg" icon={<ArrowRight size={20} />}>
                Request a Site Visit
              </Button>
              <div className="flex flex-col gap-1">
                 <div className="flex items-center gap-1">
                   {[1,2,3,4,5].map(i => <Star key={i} size={16} className="fill-accent-500 text-accent-500" />)}
                 </div>
                 <span className="text-slate-400 text-sm">Rated 5-Stars by Homeowners</span>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6 text-sm text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-accent-500" size={18} />
                <span>Fully Insured</span>
              </div>
              <div className="w-1 h-1 bg-slate-600 rounded-full"></div>
              <div>SafeContractor Approved</div>
              <div className="w-1 h-1 bg-slate-600 rounded-full"></div>
              <div>Local Southampton Experts</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
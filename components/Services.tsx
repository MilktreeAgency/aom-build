import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from './ui/Button';

export const Services: React.FC = () => {
  const services = [
    {
      title: "Extensions",
      sub: "Single & Double Storey",
      image: "/aom-build-website-images/2.jpg",
      desc: "Expand your living space with precision-engineered extensions designed to blend seamlessly with your existing home."
    },
    {
      title: "Refurbishments",
      sub: "Full Home Renovations",
      image: "/aom-build-website-images/3.jpg",
      desc: "Complete structural and aesthetic overhauls. We strip it back and rebuild it better, managed end-to-end."
    },
    {
      title: "Roofing & External",
      sub: "Long-lasting Protection",
      image: "/aom-build-website-images/4.jpg",
      desc: "High-performance roofing systems and external finishes that protect your investment and boost curb appeal."
    }
  ];

  return (
    <section id="services" className="py-24 bg-navy-950 text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
              Transforming Homes <br />
              <span className="text-slate-400">Across Hampshire.</span>
            </h2>
            <p className="text-slate-400 text-lg">
              We focus on high-impact projects where quality and management are non-negotiable.
            </p>
          </div>
          <Button variant="outline" className="text-white border-white/20 hover:bg-white hover:text-navy-950">
            View All Services
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="group relative rounded-2xl overflow-hidden aspect-[4/5] cursor-pointer">
              <img 
                src={service.image} 
                alt={service.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-80" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-accent-400 font-bold uppercase tracking-wider text-xs mb-2">{service.sub}</p>
                  <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
                  <p className="text-slate-300 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {service.desc}
                  </p>
                  <div className="inline-flex items-center gap-2 text-white font-semibold border-b border-accent-500 pb-1">
                    Learn More <ArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
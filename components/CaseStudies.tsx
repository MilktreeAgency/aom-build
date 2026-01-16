import React from 'react';
import { MapPin, Clock } from 'lucide-react';

export const CaseStudies: React.FC = () => {
  const cases = [
    {
      title: "Open Plan Extension",
      location: "Totton, Hampshire",
      duration: "12 Weeks",
      image: "/aom-build-website-images/5.jpg",
      tag: "Before / After"
    },
    {
      title: "Full Home Renovation",
      location: "Winchester, Hampshire",
      duration: "16 Weeks",
      image: "/aom-build-website-images/6.jpg",
      tag: "Refurbishment"
    },
    {
      title: "Double Storey Add-on",
      location: "Chandlers Ford",
      duration: "14 Weeks",
      image: "/aom-build-website-images/aom-build-website-images.jpg",
      tag: "Extension"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4 font-heading">
            Proven Results, <span className="text-accent-600">Not Just Promises.</span>
          </h2>
          <p className="text-lg text-slate-600">
            Real homes, real timelines, and delivered budgets. See what we're building near you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((item, idx) => (
            <div key={idx} className="bg-slate-50 rounded-xl overflow-hidden border border-slate-100 hover:shadow-lg transition-all duration-300">
              <div className="relative aspect-video">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-navy-900/90 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {item.tag}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-navy-900 mb-4">{item.title}</h3>
                <div className="flex items-center justify-between text-sm text-slate-500 border-t border-slate-200 pt-4">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-accent-500" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-accent-500" />
                    <span>{item.duration}</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200 text-center">
                    <span className="text-green-600 text-sm font-semibold flex items-center justify-center gap-2">
                        Delivered on time and on budget
                    </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
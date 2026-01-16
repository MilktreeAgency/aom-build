import React from 'react';
import { FileText, Shield, UserCheck, CalendarClock } from 'lucide-react';
import { motion } from 'framer-motion';

export const ManagementGrid: React.FC = () => {
  const features = [
    {
      icon: <FileText size={32} />,
      title: "Written Scope",
      desc: "Detailed inclusions list so there are no surprise costs."
    },
    {
      icon: <Shield size={32} />,
      title: "Daily Standards",
      desc: "Site protection and daily tidy-ups included as standard."
    },
    {
      icon: <UserCheck size={32} />,
      title: "Dedicated Lead",
      desc: "A named project manager solely responsible for your build."
    },
    {
      icon: <CalendarClock size={32} />,
      title: "Weekly Updates",
      desc: "Progress reports every Friday, so you're never guessing."
    }
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-slate-100 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6 font-heading">
            What 'Better Management' <br className="hidden md:block" />
            <span className="text-accent-600">Actually Means.</span>
          </h2>
          <p className="text-lg text-slate-600">
            Most builders are good at building, but bad at managing. We excel at both. 
            Our process is designed to eliminate the stress of home renovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-navy-900/5 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-lg bg-navy-50 flex items-center justify-center text-navy-900 mb-6 group-hover:bg-accent-500 group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
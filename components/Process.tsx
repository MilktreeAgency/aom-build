import React from 'react';
import { ClipboardCheck, HardHat, CalendarCheck, Search } from 'lucide-react';

export const Process: React.FC = () => {
  const steps = [
    {
      icon: <Search size={24} />,
      title: "1. Site Visit",
      desc: "We visit your property to understand your vision and assess feasibility."
    },
    {
      icon: <ClipboardCheck size={24} />,
      title: "2. Detailed Written Quote",
      desc: "A comprehensive breakdown of costs. No estimates, just facts."
    },
    {
      icon: <CalendarCheck size={24} />,
      title: "3. Start Date Confirmed",
      desc: "We lock in your slot and begin procurement immediately."
    },
    {
      icon: <HardHat size={24} />,
      title: "4. Managed Build",
      desc: "Daily management and weekly updates until completion."
    }
  ];

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 font-heading">
            From Quote to Completion.
          </h2>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-slate-200 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-slate-100 flex items-center justify-center text-navy-900 mb-6 shadow-sm group-hover:border-accent-500 group-hover:text-accent-600 transition-colors duration-300 relative">
                  {step.icon}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-navy-900 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-3">{step.title.split('. ')[1]}</h3>
                <p className="text-slate-600 text-sm leading-relaxed max-w-[200px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
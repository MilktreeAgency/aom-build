import React from 'react';

export const TrustBar: React.FC = () => {
  const badges = [
    { label: "Checkatrade", sub: "Vetted Member" },
    { label: "SafeContractor", sub: "Approved" },
    { label: "Federation of Master Builders", sub: "Associate" },
    { label: "TrustMark", sub: "Government Endorsed" }
  ];

  return (
    <section className="bg-white border-b border-slate-100 py-6">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-12 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
           {badges.map((badge, idx) => (
             <div key={idx} className="flex flex-col items-center md:items-start group cursor-default">
                <span className="text-xl md:text-2xl font-black text-navy-900 tracking-tighter group-hover:text-navy-800">{badge.label}</span>
                <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">{badge.sub}</span>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};
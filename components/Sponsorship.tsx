
import React from 'react';
import { Heart, Users, Building2, BookOpen, Coffee } from 'lucide-react';
import { SPONSORSHIP_TIERS } from '../constants';

const Sponsorship: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users': return <Users size={24} />;
      case 'Building2': return <Building2 size={24} />;
      case 'BookOpen': return <BookOpen size={24} />;
      default: return <Heart size={24} />;
    }
  };

  return (
    <section id="sponsorship" className="py-24 bg-white scroll-mt-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart size={32} fill="currentColor" />
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Sponsor Our Vision</h2>
          <p className="text-lg text-slate-600">
            Many of our students come from families working hard to bridge the financial gap. Your donation helps us provide essential resources and a better environment for every child.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {SPONSORSHIP_TIERS.map((tier) => (
            <div key={tier.id} className="relative flex flex-col p-8 bg-white border border-slate-200 rounded-3xl shadow-sm hover:border-emerald-500 transition-all overflow-hidden group">
              <div className="flex items-center justify-between mb-8">
                <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                  {getIcon(tier.icon)}
                </div>
                <p className="text-emerald-600 font-bold text-lg">{tier.amount}</p>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{tier.title}</h3>
              <p className="text-slate-600 mb-6 flex-grow">{tier.description}</p>
              <div className="mt-auto pt-6 border-t border-slate-100">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Impact</p>
                <p className="text-emerald-700 font-medium italic">{tier.impact}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto p-12 bg-slate-900 rounded-3xl text-white relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32"></div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">How to Donate</h3>
              <p className="text-emerald-100 mb-8 leading-relaxed">
                We accept donations via Bank Transfer, Mobile Money, or direct contribution of learning materials (Books, Shoes, Uniforms).
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center"><Coffee size={20} /></div>
                  <div>
                    <p className="font-bold">MTN Mobile Money</p>
                    <p className="text-emerald-300">024 XXX XXXX (Al-Nurudeen School Fund)</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center"><Building2 size={20} /></div>
                  <div>
                    <p className="font-bold">Bank Transfer</p>
                    <p className="text-emerald-300">GCB Bank - Kasoa Branch</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
              <h4 className="text-xl font-bold mb-4">In-Kind Donations</h4>
              <p className="text-sm text-emerald-100 mb-6">
                Prefer to donate physical items? We are currently in need of:
              </p>
              <ul className="grid grid-cols-2 gap-3 text-sm font-medium">
                {['Computers', 'Whiteboards', 'Classroom Desks', 'Science Kits', 'Reading Books', 'Art Supplies'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sponsorship;

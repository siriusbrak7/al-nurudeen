
import React from 'react';
import { Target, Eye, ShieldCheck, Heart } from 'lucide-react';
import { SCHOOL_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white scroll-mt-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Built for the Community</h2>
          <p className="text-lg text-slate-600">
            Al-Nurudeen Islamic Basic School serves as a beacon of hope in Kasoa Akweley. We believe every child deserves access to quality education, regardless of their background.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'Mission', desc: SCHOOL_INFO.mission, icon: <Target className="text-emerald-600" size={32} /> },
            { title: 'Vision', desc: SCHOOL_INFO.vision, icon: <Eye className="text-emerald-600" size={32} /> },
            { title: 'Values', desc: 'Integrity, Respect, Discipline, and Spiritual Growth.', icon: <ShieldCheck className="text-emerald-600" size={32} /> },
            { title: 'Community', desc: 'Actively engaging with Kasoa Akweley parents and leaders.', icon: <Heart className="text-emerald-600" size={32} /> },
          ].map((item, idx) => (
            <div key={idx} className="p-8 bg-slate-50 rounded-2xl hover:bg-emerald-50 transition-colors group">
              <div className="mb-6">{item.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-emerald-700">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid lg:grid-cols-2 gap-12 items-center">
           <img 
            src="https://picsum.photos/seed/kasoa/600/400" 
            alt="School Campus" 
            className="rounded-3xl shadow-lg order-2 lg:order-1"
          />
          <div className="order-1 lg:order-2">
            <h3 className="text-3xl font-bold text-slate-900 mb-6">Our History</h3>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              Founded to address the educational needs of the growing Kasoa Akweley community, Al-Nurudeen started as a small community initiative. Today, as a GES public school, we provide standard education across KG, Primary, and JHS levels.
            </p>
            <ul className="space-y-4">
              {['Dedicated GES Certified Teachers', 'Strong Islamic Moral Training', 'Active PTA Involvement', 'Participation in Inter-school Competitions'].map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

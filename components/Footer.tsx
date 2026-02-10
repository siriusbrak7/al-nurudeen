
import React from 'react';
import { GraduationCap, Facebook, Twitter, Instagram } from 'lucide-react';
import { SCHOOL_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 text-white mb-6">
              <GraduationCap size={32} className="text-emerald-500" />
              <span className="text-2xl font-bold uppercase tracking-tight">Al-Nurudeen</span>
            </div>
            <p className="max-w-md text-lg leading-relaxed mb-8">
              A GES public school dedicated to excellence and moral integrity. Building the future of Kasoa Akweley, one student at a time.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Academics', 'Sponsorship', 'Admissions', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '')}`} className="hover:text-emerald-400 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Resources</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">School Calendar</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">GES Guidelines</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">PTA Portal</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Donation Receipts</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium">
          <p>© {new Date().getFullYear()} Al-Nurudeen Islamic Basic School. All rights reserved.</p>
          <p>Located in Kasoa Akweley, Central Region, Ghana</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

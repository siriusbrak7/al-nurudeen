
import React from 'react';
import { BookMarked, GraduationCap, Microscope } from 'lucide-react';
import { ACADEMIC_PROGRAMS } from '../constants';

const Academics: React.FC = () => {
  return (
    <section id="academics" className="py-24 bg-slate-50 scroll-mt-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Academic Programs</h2>
            <p className="text-lg text-slate-600">Following the GES curriculum with an integrated approach to moral education.</p>
          </div>
          <div className="flex gap-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-emerald-600">100%</p>
              <p className="text-sm text-slate-500 font-semibold uppercase">BECE Pass Rate</p>
            </div>
            <div className="w-px h-12 bg-slate-200"></div>
            <div className="text-center">
              <p className="text-3xl font-bold text-emerald-600">15+</p>
              <p className="text-sm text-slate-500 font-semibold uppercase">Subject Areas</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {ACADEMIC_PROGRAMS.map((program, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-8">
                {idx === 0 ? <BookMarked /> : idx === 1 ? <Microscope /> : <GraduationCap />}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{program.title}</h3>
              <p className="text-slate-600 mb-8">{program.description}</p>
              <div className="flex flex-wrap gap-2">
                {program.levels.map((level, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                    {level}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-emerald-900 rounded-3xl text-white flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <h4 className="text-2xl font-bold mb-2">Ready to join our school?</h4>
            <p className="text-emerald-200">As a public school, admissions are open year-round following GES protocols. Visit us for a campus tour!</p>
          </div>
          <a href="#contact" className="px-8 py-4 bg-white text-emerald-900 rounded-xl font-bold hover:bg-emerald-50 transition-all">
            Enquiry Form
          </a>
        </div>
      </div>
    </section>
  );
};

export default Academics;

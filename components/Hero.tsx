
import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { SCHOOL_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-br from-emerald-50 to-white"></div>
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-emerald-100/50 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-6">
            <MapPin size={14} />
            Kasoa Akweley, Central Region
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
            Where <span className="text-emerald-600 italic">Faith</span> Meets <br /> Excellence.
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
            Nurturing young minds in the heart of Kasoa Akweley. We provide a holistic GES public education grounded in Islamic values and academic rigor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#about" className="px-8 py-4 bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2">
              Discover Our School <ArrowRight size={20} />
            </a>
            <a href="#sponsorship" className="px-8 py-4 bg-white text-emerald-700 border-2 border-emerald-100 rounded-xl font-bold hover:bg-emerald-50 transition-all flex items-center justify-center">
              Sponsor a Child
            </a>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img key={i} src={`https://picsum.photos/seed/${i+10}/64/64`} className="w-12 h-12 rounded-full border-4 border-white object-cover" alt="Student" />
              ))}
            </div>
            <p className="text-slate-500 font-medium">Over 400+ Students enrolled</p>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
            <img 
              src="https://picsum.photos/seed/school-ghana/800/1000" 
              className="w-full h-full object-cover" 
              alt="Al-Nurudeen School Students" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <p className="text-emerald-300 font-bold uppercase tracking-widest text-sm mb-2">Our Motto</p>
              <h2 className="text-3xl font-bold">"{SCHOOL_INFO.motto}"</h2>
            </div>
          </div>
          
          {/* Floating badge */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden sm:block">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center font-bold">GES</div>
              <div>
                <p className="text-slate-900 font-bold">Public School</p>
                <p className="text-slate-500 text-sm">Accredited Basic School</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

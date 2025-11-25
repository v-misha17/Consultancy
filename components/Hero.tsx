
import React from 'react';
import { ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-6 pb-16 md:pt-12 md:pb-24 overflow-hidden">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="relative z-10 space-y-8">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full">
             <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
             <span className="text-xs font-bold text-brand-primary tracking-wide uppercase">Trusted by 500+ Families</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight">
            Protecting What <br/>
            Matters <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">Most.</span>
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
            We don't just sell policies; we design safety nets. From child education to retirement, get a financial plan that actually fits your life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
             <button onClick={() => document.querySelector('#contact')?.scrollIntoView({behavior: 'smooth'})} className="flex items-center justify-center gap-2 bg-brand-primary text-white px-8 py-4 rounded-full font-semibold shadow-xl shadow-brand-primary/20 hover:bg-brand-dark transition-all hover:-translate-y-1">
                Book a Free Call
                <ArrowRight size={18} />
             </button>
             <button onClick={() => document.querySelector('#services')?.scrollIntoView({behavior: 'smooth'})} className="flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 px-8 py-4 rounded-full font-semibold hover:border-brand-primary hover:text-brand-primary transition-all">
                View Plans
             </button>
          </div>

          <div className="flex items-center gap-6 pt-4 text-sm font-medium text-slate-500">
             <div className="flex items-center gap-2">
               <CheckCircle2 size={18} className="text-brand-secondary" />
               <span>Zero Spam Policy</span>
             </div>
             <div className="flex items-center gap-2">
               <CheckCircle2 size={18} className="text-brand-secondary" />
               <span>IRDAI Certified Advice</span>
             </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="relative rounded-[40px] overflow-hidden shadow-2xl shadow-blue-900/10 border-[6px] border-white">
             {/* Main Hero Image - Happy Family */}
             <img 
               src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80" 
               alt="Happy family dealing with financial planning" 
               className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
             />
             
             {/* Floating Badge */}
             <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-slate-100 max-w-[200px]">
                <div className="flex items-center gap-3 mb-2">
                   <div className="bg-brand-light p-2 rounded-full text-brand-primary">
                      <ShieldCheck size={20} />
                   </div>
                   <div className="text-xs font-bold text-slate-800 uppercase">Peace of Mind</div>
                </div>
                <p className="text-[10px] text-slate-500 leading-tight">
                   Comprehensive coverage analysis for every life stage.
                </p>
             </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -z-10 top-10 -right-10 w-full h-full bg-brand-primary/5 rounded-[40px] rotate-3"></div>
          <div className="absolute -z-10 -bottom-10 -left-10 w-40 h-40 bg-brand-secondary/10 rounded-full blur-2xl"></div>
        </div>
      </div>
    </section>
  );
};

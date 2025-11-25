
import React from 'react';
import { Phone, Mail, Check, MapPin, ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="space-y-16 pb-10">
       {/* Why Us / About Feature */}
       <section id="why-us" className="grid md:grid-cols-2 gap-12 items-center bg-white p-8 md:p-12 rounded-[32px] shadow-sm border border-slate-100">
          <div className="order-2 md:order-1 relative rounded-3xl overflow-hidden h-full min-h-[300px]">
             <img 
               src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1932&q=80" 
               alt="Consultation meeting" 
               className="absolute inset-0 w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="text-white">
                   <div className="text-2xl font-bold">100% Ethical Advisory</div>
                   <p className="text-white/80 text-sm mt-1">We prioritize your needs over policies.</p>
                </div>
             </div>
          </div>

          <div className="order-1 md:order-2">
             <div className="text-brand-secondary font-bold tracking-wider text-xs uppercase mb-2">Why Choose Smark</div>
             <h2 className="text-3xl font-bold text-slate-900 mb-6">More than just an agent. <br/>A partner for life.</h2>
             
             <div className="space-y-6">
                {[
                   { title: "Education First", desc: "We explain the 'Why' and 'How' before you sign anything." },
                   { title: "Holistic Approach", desc: "We look at your entire financial picture, not just one policy." },
                   { title: "Lifetime Support", desc: "From application to claims, we are always one call away." }
                ].map((item, i) => (
                   <div key={i} className="flex gap-4">
                      <div className="mt-1 w-6 h-6 rounded-full bg-brand-light flex items-center justify-center text-brand-primary shrink-0">
                         <Check size={14} strokeWidth={3} />
                      </div>
                      <div>
                         <h4 className="font-bold text-slate-800 text-sm">{item.title}</h4>
                         <p className="text-slate-500 text-sm mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                   </div>
                ))}
             </div>
          </div>
       </section>

       {/* Contact Banner */}
       <section id="contact" className="relative rounded-[32px] overflow-hidden bg-slate-900 text-white p-8 md:p-16">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 opacity-20">
             <img 
               src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80" 
               alt="Office background" 
               className="w-full h-full object-cover grayscale"
             />
          </div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
             <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's plan your future.</h2>
                <p className="text-slate-300 mb-8 max-w-md text-lg">
                   Reach out for a quiet, no-obligation discussion about your protection needs.
                </p>
                
                <div className="space-y-4">
                   <a href="mailto:contact@smark.com" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                      <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center">
                         <Mail size={20} />
                      </div>
                      <div>
                         <div className="text-xs text-slate-400 uppercase font-bold">Email Us</div>
                         <div className="text-white font-medium">contact@smark.com</div>
                      </div>
                   </a>
                   
                   <a href="tel:+910000000000" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                      <div className="w-10 h-10 rounded-full bg-brand-secondary flex items-center justify-center">
                         <Phone size={20} />
                      </div>
                      <div>
                         <div className="text-xs text-slate-400 uppercase font-bold">Call Us</div>
                         <div className="text-white font-medium">+91-XXXXXXXXXX</div>
                      </div>
                   </a>
                </div>
             </div>

             <div className="bg-white text-slate-900 rounded-3xl p-8 shadow-2xl">
                <h3 className="text-xl font-bold mb-6">Request a Callback</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Your Name</label>
                      <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary" placeholder="John Doe" />
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone Number</label>
                      <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary" placeholder="+91..." />
                   </div>
                   <button className="w-full bg-brand-primary text-white font-bold py-4 rounded-xl hover:bg-brand-dark transition-colors flex items-center justify-center gap-2">
                      Submit Request <ArrowRight size={18} />
                   </button>
                   <p className="text-center text-xs text-slate-400 mt-2">We respect your privacy. No spam.</p>
                </form>
             </div>
          </div>
       </section>
    </div>
  );
};

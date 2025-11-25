
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: "Life & Term Insurance",
    desc: "Secure your family's future with coverage that matches your real-life needs and income.",
    image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    color: "bg-blue-600"
  },
  {
    title: "Health Protection",
    desc: "Comprehensive medical cover so you never have to compromise on treatment quality.",
    image: "https://images.unsplash.com/photo-1576091160550-217358c7e618?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    color: "bg-teal-500"
  },
  {
    title: "Child's Future",
    desc: "Smart savings plans to fund higher education and your child's biggest dreams.",
    image: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    color: "bg-indigo-500"
  },
  {
    title: "Retirement Planning",
    desc: "Build a corpus that lets you maintain your lifestyle and independence forever.",
    image: "https://images.unsplash.com/photo-1473186578169-2148f96677f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    color: "bg-orange-500"
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
           <h2 className="text-3xl font-bold text-slate-900 mb-2">Our Core Services</h2>
           <p className="text-slate-500 max-w-md">Structured financial solutions designed for clarity, growth, and absolute security.</p>
        </div>
        <button className="text-brand-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">
           See all services <ArrowUpRight size={18} />
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, idx) => (
          <div key={idx} className="group relative bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
            <div className="h-48 overflow-hidden relative">
               <div className={`absolute inset-0 opacity-20 group-hover:opacity-10 transition-opacity ${s.color}`}></div>
               <img 
                 src={s.image} 
                 alt={s.title} 
                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
               />
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-brand-primary transition-colors">{s.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-1">{s.desc}</p>
              
              <div className="flex items-center text-sm font-semibold text-brand-dark group-hover:translate-x-1 transition-transform cursor-pointer">
                Learn more <ArrowUpRight size={16} className="ml-1 text-brand-secondary" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-3 z-50 mx-4 md:mx-auto max-w-6xl">
      <div className="bg-white/90 backdrop-blur-md border border-slate-200 rounded-full px-4 py-3 shadow-lg shadow-brand-primary/5 flex items-center justify-between">
        
        {/* Brand */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Logo />
          <div className="flex flex-col">
            <span className="font-bold text-brand-dark text-lg leading-tight tracking-wide">SMARK</span>
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Consultancy</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 bg-slate-100/50 p-1 rounded-full border border-slate-100">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-brand-primary hover:bg-white rounded-full transition-all duration-200"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button 
            onClick={() => scrollTo('#contact')}
            className="flex items-center gap-2 bg-gradient-to-r from-brand-primary to-brand-accent text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-lg shadow-brand-primary/20 hover:shadow-brand-primary/40 hover:-translate-y-0.5 transition-all duration-300"
          >
            Book a Call
            <ArrowUpRight size={16} />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-white rounded-2xl border border-slate-100 shadow-xl flex flex-col gap-2 md:hidden animate-in fade-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="w-full text-left px-4 py-3 text-slate-700 hover:bg-slate-50 rounded-xl font-medium transition-colors"
            >
              {link.label}
            </button>
          ))}
          <div className="h-px bg-slate-100 my-1"></div>
          <button 
             onClick={() => scrollTo('#contact')}
             className="w-full bg-brand-primary text-white py-3 rounded-xl font-medium"
          >
            Book a Consultation
          </button>
        </div>
      )}
    </nav>
  );
};

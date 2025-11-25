
import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { AIChat } from './components/AIChat';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-brand-primary/20 selection:text-brand-dark pb-12 font-sans">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8">
        <Hero />
        <Services />
        <Contact />
      </main>

      <footer className="border-t border-slate-200 mt-12 pt-8 text-center pb-8">
        <div className="flex justify-center items-center gap-2 mb-4">
           <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-white font-bold text-xs">SC</div>
           <span className="font-bold text-slate-700">SMARK CONSULTANCY</span>
        </div>
        <p className="text-slate-400 text-xs">
          &copy; {new Date().getFullYear()} Smark Consultancy. All rights reserved. <br/>
          Licensed & Certified Insurance Advisor.
        </p>
      </footer>

      <AIChat />
    </div>
  );
}

export default App;

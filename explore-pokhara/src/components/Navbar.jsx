import React from 'react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-900/60 backdrop-blur-md border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#" className="text-xl font-bold tracking-wider text-white">
          🏔️ <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-emerald-400">POKHARA</span> TRAVEL
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm">
          <a href="#" className="text-cyan-400 transition">Home</a>
          <a href="#places" className="text-slate-300 hover:text-white transition">Explore</a>
          <a href="#adventure" className="text-slate-300 hover:text-white transition">Activities</a>
          <a href="#contact" className="text-slate-300 hover:text-white transition">Contact</a>
        </div>

        {/* CTA Button */}
        <a 
          href="#contact" 
          className="bg-linear-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg shadow-cyan-500/20 transition-all active:scale-95"
        >
          Book Guide
        </a>
      </div>
    </nav>
  );
}
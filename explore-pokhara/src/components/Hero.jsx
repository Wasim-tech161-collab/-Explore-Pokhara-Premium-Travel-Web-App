import React from 'react';

// Perfectly mapped high-resolution background asset
import heroImage from '../assets/hero.jpg'; 

export default function Hero() {
  return (
    <header 
      className="relative text-white min-h-screen w-full flex flex-col justify-center items-center text-center bg-cover bg-center bg-no-repeat px-6" 
      style={{ 
        backgroundImage: `url(${heroImage})`,
        imageRendering: '-webkit-optimize-contrast' /* Forces the browser to render the background with high contrast sharpness */
      }}
    >
      {/* Premium Solid Dark Tint Overlay (REMOVED backdrop-blur to keep the image perfectly sharp) */}
      <div className="absolute inset-0 bg-slate-950/45 z-0" />

      {/* Main Content Layer */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Elegant mini tracking badge */}
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-4 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
          Discover Nepal
        </span>

        {/* High-Impact Brand Typography */}
        <h1 className="text-5xl md:text-8xl font-extrabold mb-6 tracking-tight text-white drop-shadow-2xl">
          Explore <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-300 via-teal-200 to-emerald-300">Pokhara</span>
        </h1>
        
        {/* Smooth, legible sub-headline */}
        <p className="max-w-2xl text-lg md:text-xl text-slate-200 font-light leading-relaxed mb-10 drop-shadow-md">
          The breathtaking gateway to the Annapurna region. Immerse yourself in tranquil lakes, dramatic mountain ridges, and world-class adventure.
        </p>

        {/* Professional Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
          <a 
            href="#places" 
            className="w-full sm:w-auto bg-linear-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-xl shadow-cyan-500/20 transition-all duration-200 active:scale-95 text-center"
          >
            Plan Your Trip
          </a>
          
          <a 
            href="#adventure" 
            className="w-full sm:w-auto bg-white/10 hover:bg-white/15 text-white font-medium px-8 py-3.5 rounded-xl border border-white/20 backdrop-blur-md transition-all duration-200 active:scale-95 text-center"
          >
            Explore Activities
          </a>
        </div>

      </div>
    </header>
  );
}
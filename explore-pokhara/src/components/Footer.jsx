import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 px-6 border-t border-white/5 font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Side: Copyright */}
        <div className="text-sm">
          &copy; {new Date().getFullYear()} Pokhara Travel. All rights reserved.
        </div>

        {/* Right Side: Professional Developer Credit */}
        <div className="text-sm tracking-wide text-slate-500">
          Designed & Developed by{" "}
          <span className="font-semibold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 transition duration-300 cursor-pointer">
            Wasim Akhtar
          </span>
        </div>

      </div>
    </footer>
  );
}
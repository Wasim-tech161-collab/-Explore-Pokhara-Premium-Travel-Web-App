import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-950 text-white px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Get In Touch</span>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-2 tracking-tight">Plan Your Pokhara Journey</h2>
          <p className="text-slate-400 mt-4">
            Have questions about trekking routes, paragliding bookings, or hotel recommendations? Drop us a message and our local travel experts will get back to you within 24 hours.
          </p>
        </div>

        {/* Content Grid: Info Side + Form Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Information Cards (4 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-bold tracking-tight mb-4 text-white">Contact Information</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Feel free to reach out to us through any of these channels or visit our visitor center directly at the lakeside.
            </p>

            {/* Info Cards */}
            <div className="bg-slate-900/40 p-5 rounded-xl border border-white/5 flex items-center gap-4">
              <div className="text-2xl p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">📍</div>
              <div>
                <h4 className="text-sm font-semibold text-white">Our Office Location</h4>
                <p className="text-xs text-slate-400 mt-0.5">Lakeside Road-06, Pokhara, Nepal</p>
              </div>
            </div>

            <div className="bg-slate-900/40 p-5 rounded-xl border border-white/5 flex items-center gap-4">
              <div className="text-2xl p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">📞</div>
              <div>
                <h4 className="text-sm font-semibold text-white">Phone & WhatsApp</h4>
                <p className="text-xs text-slate-400 mt-0.5">+977 9800000000 / +977 61-460000</p>
              </div>
            </div>

            <div className="bg-slate-900/40 p-5 rounded-xl border border-white/5 flex items-center gap-4">
              <div className="text-2xl p-3 bg-purple-500/10 text-purple-400 rounded-xl">📧</div>
              <div>
                <h4 className="text-sm font-semibold text-white">Email Inquiries</h4>
                <p className="text-xs text-slate-400 mt-0.5">info@explorenepal.com / booking@explorenepal.com</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Customer Form (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-900/30 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-2xl">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              
              {/* Row: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Wasim Akhtar" 
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition duration-200"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="wasim@example.com" 
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition duration-200"
                    required
                  />
                </div>
              </div>

              {/* Row: Subject Options Selector */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">What are you planning?</label>
                <select className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-300 focus:outline-none focus:border-cyan-500 transition duration-200 appearance-none">
                  <option>Leisure & Sightseeing (Lakes, Temples, Sunrises)</option>
                  <option>Extreme Adventures (Paragliding, Ziplining, Bungee)</option>
                  <option>Trekking Gateway (ABC Trek, Poon Hill, Mardi Himal)</option>
                  <option>Custom Tailored Group Package</option>
                </select>
              </div>

              {/* Row: Message Textarea */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Your Message</label>
                <textarea 
                  rows="5" 
                  placeholder="Tell us about your travel dates, group size, or specific activities you want to experience..." 
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition duration-200 resize-none"
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="w-full bg-linear-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white font-semibold py-4 rounded-xl shadow-xl shadow-cyan-500/10 transition duration-200 active:scale-98 text-sm tracking-wide"
              >
                Send Travel Inquiry
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
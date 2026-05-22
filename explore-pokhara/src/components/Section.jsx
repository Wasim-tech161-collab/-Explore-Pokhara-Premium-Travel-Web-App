import React from 'react';

// Make sure these images exist in your assets folder!
import peacePagoda from '../assets/lakeside.jpg'; // Using placeholder assets or update paths
import barahiTemple from '../assets/Pokhara.jpg';
import caveImg from '../assets/Mountain.jpg';

export default function Section() {
  const lakes = [
    { name: "🌊 Phewa Lake", desc: "The largest and most famous lake in Pokhara, known for its calm waters and breathtaking mountain reflections. In the middle lies the sacred Tal Barahi Temple, reachable only by boat." },
    { name: "🌿 Begnas Lake", desc: "A peaceful and beautiful freshwater lake located a short distance away. It offers a calm, relaxing atmosphere away from crowded tourist areas, perfect for fishing and relaxation." },
    { name: "🌊 Rupa Lake", desc: "Known for its clean environment and rich biodiversity. Surrounded by green forests and hills, it offers a quiet, refreshing escape for nature lovers." }
  ];

  const adventures = [
    { icon: "🪂", title: "Paragliding", desc: "Flights begin from Sarangkot hill, offering breathtaking aerial views of Phewa Lake and the snow-capped Annapurna range." },
    { icon: "🚣", title: "Boating & Kayaking", desc: "Enjoy peaceful water activities on Phewa, Begnas, and Rupa lakes while experiencing the calm beauty of nature." },
    { icon: "🚵", title: "Mountain Biking", desc: "Exciting trails through forests, traditional villages, hills, and beautiful panoramic lakeside routes." },
    { icon: "🪢", title: "Zipline & Bungee", desc: "Features one of the world's steepest zipline experiences along with thrilling cliff-side bungee jumping." },
    { icon: "🥾", title: "Trekking Gateway", desc: "The starting point for world-famous trekking routes, including the Annapurna Circuit and Base Camp." }
  ];

  return (
    <div id="places" className="bg-slate-950 text-slate-100 px-6 py-20 font-sans">
      <div className="max-w-6xl mx-auto space-y-24">
        
        {/* --- LAKES SECTION --- */}
        <section>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Natural Wonders</span>
            <h2 className="text-3xl md:text-5xl font-extrabold mt-2 tracking-tight">The City of Lakes</h2>
            <p className="text-slate-400 mt-4 leading-relaxed">
              Pokhara is proudly known as the "City of Lakes" because of its breathtaking collection of natural freshwater lakes surrounded by green hills and snow-capped mountains.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {lakes.map((lake, i) => (
              <div key={i} className="bg-slate-900/40 p-6 rounded-2xl border border-white/5 hover:border-cyan-500/20 transition duration-300">
                <h3 className="text-xl font-bold mb-3 text-white">{lake.name}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{lake.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- ADVENTURE HUB SECTION --- */}
        <section id="adventure">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Adrenaline Capital</span>
            <h2 className="text-3xl md:text-5xl font-extrabold mt-2 tracking-tight">Adventure Hub</h2>
            <p className="text-slate-400 mt-4 leading-relaxed">
              A perfect combination of mountains, lakes, hills, and open skies, making it an ideal destination for outdoor activities and extreme sports.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {adventures.map((adv, i) => (
              <div key={i} className="flex gap-4 bg-slate-900/60 p-5 rounded-xl border border-white/5 hover:bg-slate-900 transition">
                <span className="text-3xl p-2 bg-slate-800/80 rounded-lg h-fit">{adv.icon}</span>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{adv.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{adv.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- CULTURE & EXPERIENCE SECTION --- */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Stay & Culture</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 text-white tracking-tight">Where to Stay & Eat</h2>
            <p className="text-slate-400 mt-4 leading-relaxed text-sm">
              The most popular tourist area is Lakeside (Baidam), located beside the beautiful Phewa Lake. This vibrant area is filled with comfortable hotels, cozy cafes, and travel agencies.
            </p>
            <p className="text-slate-400 mt-3 leading-relaxed text-sm">
              At night, the Lakeside area becomes even more attractive with live music, rooftop restaurants, peaceful lakeside walks, and colorful city lights reflecting on the water.
            </p>
          </div>
          
          <div className="bg-slate-900/40 p-6 rounded-2xl border border-white/5 space-y-4">
            <h3 className="font-bold text-white text-lg border-b border-white/10 pb-2">💡 Quick Information</h3>
            <ul className="space-y-3 text-xs text-slate-400">
              <li>📍 <strong className="text-white">Address:</strong> Lakeside, Pokhara, Nepal</li>
              <li>📞 <strong className="text-white">Phone:</strong> +977 9800000000</li>
              <li>📧 <strong className="text-white">Email:</strong> info@explorenepal.com</li>
            </ul>
          </div>
        </section>

      </div>
    </div>
  );
}
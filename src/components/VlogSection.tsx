import { Instagram } from 'lucide-react';

const VLOG_VIDEO = 'https://res.cloudinary.com/gu3r4btn/video/upload/v1786492093/SnapInsta.to_AQMV3eU8GDQAD3k7oPCUGj23lg7B8DEczIDmFiCAlowsEbvnNbypGwAQw3YPKBTP1nB3V5c7p06OjuuuwS-w_OMRHN13RVa4GERVw34_hvq3ac.mp4';

export default function VlogSection() {
  return (
    <section className="py-16 px-4 bg-gray-900 text-white relative overflow-hidden" id="vlog">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <span className="text-xs uppercase tracking-widest bg-purple-500/20 text-purple-300 px-4 py-1.5 rounded-full border border-purple-400/30 font-semibold">
          Bastidores & Novidades
        </span>

        <h2 className="text-3xl md:text-5xl font-extrabold text-white">
          Vlog Atacadão do Jeans
        </h2>

        <p className="text-gray-300 max-w-xl mx-auto text-base md:text-lg">
          Acompanhe os bastidores da nossa loja, reposições de estoque e provadores em tempo real!
        </p>

        <div className="max-w-sm md:max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl border border-gray-800 bg-black aspect-[9/16]">
          <video
            src={VLOG_VIDEO}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <a
            href="https://www.instagram.com/lojasadj/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600 text-white px-8 py-3.5 rounded-full font-bold shadow-lg hover:scale-105 transition-all shine"
          >
            <Instagram size={20} />
            <span>Acompanhar & Seguir no Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
}

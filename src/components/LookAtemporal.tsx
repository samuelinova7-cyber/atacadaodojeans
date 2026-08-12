import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram } from 'lucide-react';

const images = [
  'https://res.cloudinary.com/gu3r4btn/image/upload/v1786491985/SnapInsta.to_769394859_18618132289028661_8956780734731660426_n_hxjqhz.jpg',
  'https://res.cloudinary.com/gu3r4btn/image/upload/v1786491985/SnapInsta.to_769251878_18618132271028661_3123617535189824133_n_ujs1ab.jpg',
  'https://res.cloudinary.com/gu3r4btn/image/upload/v1786491985/SnapInsta.to_769375159_18618132280028661_854274969933307412_n_jawvrz.jpg',
];

export default function LookAtemporal() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden" id="atemporal">
      <div className="max-w-6xl mx-auto text-center space-y-6">
        <span className="text-xs uppercase tracking-widest bg-amber-500/20 text-amber-300 px-4 py-1.5 rounded-full border border-amber-400/30 font-semibold">
          Destaque Exclusivo
        </span>
        
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
          Look Atemporal & Sofisticado
        </h2>

        <p className="text-lg md:text-xl text-gray-300 italic max-w-2xl mx-auto font-light leading-relaxed">
          "Um look atemporal sofisticado e cheio de personalidade para acompanhar cada ocasião"
        </p>

        <div className="pt-6 flex justify-center">
          <a
            href="https://www.instagram.com/lojasadj/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600 text-white px-8 py-3.5 rounded-full font-bold shadow-xl hover:scale-105 hover:shadow-pink-500/25 transition-all shine"
          >
            <Instagram size={20} />
            <span>Seguir no Instagram</span>
          </a>
        </div>

        {/* Carousel Block */}
        <div className="mt-10 max-w-md mx-auto aspect-[3/4] relative rounded-2xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.8)] border border-amber-500/20">
          <AnimatePresence mode="wait">
            <motion.img
              key={images[index]}
              src={images[index]}
              alt="Look Atemporal"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>

          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-10">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  index === i ? 'w-6 bg-amber-400' : 'w-2 bg-white/50'
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

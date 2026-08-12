import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram } from 'lucide-react';

const menImages = [
  'https://res.cloudinary.com/gu3r4btn/image/upload/v1786491986/SnapInsta.to_765284196_18617319037028661_2046971733494785482_n_hiabbz.jpg',
  'https://res.cloudinary.com/gu3r4btn/image/upload/v1786491985/SnapInsta.to_765886722_18617319046028661_8037852419706753288_n_wmaiir.jpg',
  'https://res.cloudinary.com/gu3r4btn/image/upload/v1786491985/SnapInsta.to_765199455_18617319055028661_5898957574981834366_n_hjhrrr.jpg',
  'https://res.cloudinary.com/gu3r4btn/image/upload/v1786491985/SnapInsta.to_765198559_18617319082028661_6153109497596238553_n_fsvkz4.jpg',
  'https://res.cloudinary.com/gu3r4btn/image/upload/v1786491985/SnapInsta.to_764421047_18617319079028661_5655836849794961839_n_afp6g9.jpg',
  'https://res.cloudinary.com/gu3r4btn/image/upload/v1786491985/SnapInsta.to_765069384_18617319070028661_8652554536573119515_n_o8kte4.jpg',
];

const MEN_VIDEO = 'https://res.cloudinary.com/gu3r4btn/video/upload/v1786491991/SnapInsta.to_AQMXQ1KkKFbj01tiBWfWUz9ytHWW9aiQfATfvkz4hnm7iJhvCF_9teoFhkS0T85n7kjySIXRInXnzMSsCyJWx8O3jiHW1LZPBmAEuCI_bwxgvy.mp4';

export default function MenSection() {
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % menImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 px-4 bg-slate-950 text-white relative overflow-hidden" id="masculino">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest bg-blue-500/20 text-blue-300 px-4 py-1.5 rounded-full border border-blue-400/30 font-semibold">
            Moda Masculina
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Linha Masculina
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-base md:text-lg">
            Estilo, bermudas, calças e peças exclusivas em jeans para o homem moderno.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
          {/* Alternating Images Block */}
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-2xl space-y-3">
            <h3 className="text-xl font-bold text-blue-400 text-center">Catálogo de Fotos</h3>
            <div className="aspect-[3/4] relative rounded-xl overflow-hidden bg-slate-950">
              <AnimatePresence mode="wait">
                <motion.img
                  key={menImages[imgIndex]}
                  src={menImages[imgIndex]}
                  alt="Moda Masculina ADJ"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.7 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
                {menImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIndex(i)}
                    className={`h-2 rounded-full transition-all ${
                      imgIndex === i ? 'w-5 bg-blue-500' : 'w-2 bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Separated Auto-playing Video Block */}
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-2xl space-y-3">
            <h3 className="text-xl font-bold text-blue-400 text-center">Vídeo em Destaque</h3>
            <div className="aspect-[3/4] relative rounded-xl overflow-hidden bg-black">
              <video
                src={MEN_VIDEO}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-4">
          <a
            href="https://www.instagram.com/lojasadj/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600 text-white px-8 py-3.5 rounded-full font-bold shadow-lg hover:scale-105 transition-all shine"
          >
            <Instagram size={20} />
            <span>Seguir no Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
}

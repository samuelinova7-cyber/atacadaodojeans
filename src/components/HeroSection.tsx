import { useState, useEffect } from 'react';
import * as motion from 'motion/react-client';

const images = [
  'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785894678/WhatsApp_Image_2026-08-04_at_10.45.33_PM_2_eu1k7i.jpg',
  'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785894678/WhatsApp_Image_2026-08-04_at_10.45.33_PM_1_k3t9uq.jpg',
  'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785894678/WhatsApp_Image_2026-08-04_at_10.45.30_PM_q8tcrj.jpg',
  'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785894678/WhatsApp_Image_2026-08-04_at_10.45.33_PM_a76zmt.jpg'
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-20 px-4 text-center overflow-hidden">
      <motion.div 
        key={index}
        className="absolute inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
      >
        <img src={images[index]} alt="Hero Background" className="w-full h-full object-cover" />
        <motion.div 
          className="absolute inset-0 bg-white/30"
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
      <div className="max-w-4xl mx-auto relative z-10 bg-white/70 p-8 rounded-xl backdrop-blur-sm">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Atacadão do Jeans — Moda, Estilo e Atacado</h1>
        <p className="text-lg text-gray-700 mb-8">Encontre o melhor do jeans e das coleções femininas com envio para todo o Brasil.</p>
        <a href="#contato" className="bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-blue-700 shine">Fazer Pedido via WhatsApp</a>
      </div>
    </section>
  );
}

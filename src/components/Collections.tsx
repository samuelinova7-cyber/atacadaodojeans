import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export default function Collections() {
  const [fitnessIndex, setFitnessIndex] = useState(0);
  const [summerIndex, setSummerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFitnessIndex((prev) => (prev + 1) % 2);
      setSummerIndex((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const collections = [
    { 
      title: 'Linha Denim & Casual', 
      desc: 'Estilo Peplum, Jaquetas e combinações urbanas',
      media: [{ type: 'video', url: 'https://res.cloudinary.com/mcmdjnsb/video/upload/v1785895503/SnapInsta.to_AQP2niTFMsRWjfiIGucg8_0CatB95IDPI9UkOoWIAhK0lH-8Meujkh-8uJvG9o96tQnXsVWHeSIeObbQ-7dN1ECte35LjmRm05dN9ao_eqdgbw.mp4' }]
    },
    { 
      title: 'Coleção Verão / Silent Summer', 
      desc: 'Vestidos leves, macacões fluídos e Moda Praia',
      media: [
        { type: 'image', url: 'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785895495/SnapInsta.to_639548237_18568504816028661_6127864034601546684_n_lgokwe.jpg' },
        { type: 'image', url: 'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785895495/SnapInsta.to_639674119_18568504834028661_5133997389093263079_n_ptwlxm.jpg' },
        { type: 'image', url: 'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785895494/SnapInsta.to_639728714_18568504825028661_4243931957512948489_n_jattdo.jpg' }
      ]
    },
    { 
      title: 'Linha Fitness (Movimente-se)', 
      desc: 'Conjuntos de academia, tops, legging e acessórios',
      media: [
        { type: 'image', url: 'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785895496/SnapInsta.to_489459708_18502132366028661_4610744109062986422_n_va7m9n.jpg' },
        { type: 'image', url: 'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785895493/SnapInsta.to_489458076_18502132153028661_115390791388285405_n_nhk21i.jpg' }
      ]
    },
  ];

  return (
    <section className="py-16 px-4 bg-gray-50" id="colecoes">
      <h2 className="text-3xl font-bold text-center mb-12">Coleções em Destaque</h2>
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        {collections.map((c) => (
          <motion.div 
            key={c.title} 
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 space-y-4 relative overflow-hidden"
            whileHover={{ scale: 1.02 }}
          >
            <motion.div
              className="absolute inset-0 bg-white/20 z-10 pointer-events-none"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
            <h3 className="text-xl font-bold">{c.title}</h3>
            <p className="text-gray-600">{c.desc}</p>
            <div className="grid grid-cols-1 gap-2">
              {c.title === 'Linha Fitness (Movimente-se)' ? (
                <img src={c.media[fitnessIndex].url} alt={c.title} className="w-full rounded-lg" />
              ) : c.title === 'Coleção Verão / Silent Summer' ? (
                <img src={c.media[summerIndex].url} alt={c.title} className="w-full rounded-lg" />
              ) : (
                c.media.map((m, i) => (
                  <video key={i} src={m.url} autoPlay muted loop playsInline className="w-full rounded-lg" />
                ))
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

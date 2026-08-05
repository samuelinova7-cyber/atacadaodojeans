import { motion } from 'motion/react';

const posts = [
  'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785897538/SnapInsta.to_489074343_18502131895028661_8484241959144138603_n_goi4mu.jpg',
  'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785897538/SnapInsta.to_488969018_18502132660028661_2068324615720424962_n_fwvkay.jpg',
  'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785897536/SnapInsta.to_489453447_18502160530028661_1258451919242394767_n_hdjapd.jpg',
  'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785897537/SnapInsta.to_489647978_18502160260028661_6013757229757280628_n_nw7hw5.jpg',
  'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785897535/SnapInsta.to_489452829_18502160968028661_2349217830015641207_n_mybgiw.jpg',
  'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785897534/SnapInsta.to_490039695_18502161898028661_4432792502356792514_n_xstkhm.jpg',
  'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785897533/SnapInsta.to_489555443_18502162315028661_7344917170562456566_n_s7hgso.jpg',
];

const BACKGROUND_IMAGE = 'https://res.cloudinary.com/mcmdjnsb/image/upload/v1785897056/WhatsApp_Image_2026-08-04_at_11.21.03_PM_yfpi1h.jpg';

export default function FitnessSection() {
  return (
    <section className="py-16 text-white overflow-hidden relative" id="fitness">
      {/* Blurred Scrolling Background */}
      <motion.div 
        className="absolute inset-0 z-0"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        <img src={BACKGROUND_IMAGE} alt="Background" className="w-[200%] h-full object-cover blur-md" />
      </motion.div>

      <div className="relative z-10">
        <h2 className="text-3xl font-bold text-center mb-4 drop-shadow-lg">Linha Fitness</h2>
        <p className="text-center text-gray-100 mb-8 max-w-lg mx-auto drop-shadow-md">Confira nosso catálogo completo e interaja com nossa comunidade no Instagram!</p>
        <div className="flex justify-center mb-12">
            <a href="https://www.instagram.com/lojasadj/" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:opacity-90 transition-all shine border border-white/20 drop-shadow-md">
                Ver no Instagram
            </a>
        </div>
        
        {/* Principal Image */}
        <motion.div 
          className="relative w-64 h-64 mx-auto mb-12 rounded-full overflow-hidden border-4 border-white shadow-[0_0_20px_rgba(255,255,255,0.5)]"
          animate={{ filter: ["brightness(1)", "brightness(1.5)", "brightness(1)"] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <img src="https://res.cloudinary.com/mcmdjnsb/image/upload/v1785895493/SnapInsta.to_489458076_18502132153028661_115390791388285405_n_nhk21i.jpg" alt="Fitness Principal" className="w-full h-full object-cover" />
        </motion.div>

        {/* Infinite Scroll Posts */}
        <motion.div 
          className="flex gap-4"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {[...posts, ...posts].map((post, i) => (
            <a key={i} href="https://www.instagram.com/lojasadj/" target="_blank" rel="noopener noreferrer" className="block w-60 h-60 flex-shrink-0 bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:scale-105 transition-transform">
              <img src={post} alt="Instagram Post" className="w-full h-full object-cover" />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

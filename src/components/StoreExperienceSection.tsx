import { MapPin } from 'lucide-react';

const STORE_EXPERIENCE_VIDEO = 'https://res.cloudinary.com/gu3r4btn/video/upload/v1786492110/SnapInsta.to_AQPG5f5kPEF2pYQyBdfsoAbf2sdOp9fmOH_DNsrTiXi1YTpIV7K_Yxs4D7H0PTpIbCynrolECinSwnEhmP7ZkeMH7vnFV8w_Y9LAze4_jxmg4c.mp4';

export default function StoreExperienceSection() {
  return (
    <section className="py-16 px-4 bg-slate-900 text-white relative overflow-hidden" id="experiencia-loja">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <span className="text-xs uppercase tracking-widest bg-blue-500/20 text-blue-300 px-4 py-1.5 rounded-full border border-blue-400/30 font-semibold inline-flex items-center gap-1.5">
          <MapPin size={14} /> Visite Nossas Lojas
        </span>

        <h2 className="text-3xl md:text-5xl font-extrabold text-white">
          Venha Conferir Nossa Loja Presencialmente
        </h2>

        <p className="text-gray-300 max-w-xl mx-auto text-base md:text-lg">
          Ambiente amplo, atendimento humanizado e milhares de opções em jeans à sua disposição em nossas unidades.
        </p>

        <div className="max-w-sm md:max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-black aspect-[9/16]">
          <video
            src={STORE_EXPERIENCE_VIDEO}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <a
            href="#lojas"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-full font-bold shadow-lg transition-all shine"
          >
            Ver Endereços das Unidades
          </a>
        </div>
      </div>
    </section>
  );
}

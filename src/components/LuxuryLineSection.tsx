import { Sparkles, CheckCircle2 } from 'lucide-react';

const LUXURY_VIDEO = 'https://res.cloudinary.com/gu3r4btn/video/upload/v1786492102/WhatsApp_Video_2026-08-11_at_7.45.09_PM_cg1sro.mp4';

export default function LuxuryLineSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-white relative overflow-hidden" id="linha-luxo">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-300 px-5 py-2 rounded-full border border-amber-500/30 font-semibold text-xs uppercase tracking-widest">
          <Sparkles size={16} className="text-amber-400" />
          <span>Qualidade Premium & Elegância</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-500 bg-clip-text text-transparent">
          Qualidade Impecável & Linha de Luxo
        </h2>

        <p className="text-gray-300 max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed">
          Cada peça da nossa linha de luxo é confeccionada com tecidos nobres, alta durabilidade e modelagem sob medida para valorizar a sua silhueta com total conforto.
        </p>

        {/* Benefits Badges */}
        <div className="flex flex-wrap justify-center gap-4 text-sm text-amber-200/90 font-medium pt-2">
          <span className="flex items-center gap-1.5 bg-zinc-800/80 px-4 py-2 rounded-full border border-zinc-700">
            <CheckCircle2 size={16} className="text-amber-400" /> Jeans com Elastano Premium
          </span>
          <span className="flex items-center gap-1.5 bg-zinc-800/80 px-4 py-2 rounded-full border border-zinc-700">
            <CheckCircle2 size={16} className="text-amber-400" /> Acabamento de Alta Costura
          </span>
          <span className="flex items-center gap-1.5 bg-zinc-800/80 px-4 py-2 rounded-full border border-zinc-700">
            <CheckCircle2 size={16} className="text-amber-400" /> Veste Perfeitamente
          </span>
        </div>

        {/* Full aspect ratio video container - preserving full view without cropping */}
        <div className="mt-8 mx-auto max-w-2xl rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(245,158,11,0.2)] border-2 border-amber-500/30 bg-black">
          <video
            src={LUXURY_VIDEO}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-auto max-h-[80vh] object-contain mx-auto"
          />
        </div>

        <div className="pt-4">
          <a
            href="https://wa.me/5579999850333"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-zinc-950 font-extrabold px-9 py-4 rounded-full text-lg shadow-xl transition-all shine"
          >
            Garantir Minhas Peças de Luxo
          </a>
        </div>
      </div>
    </section>
  );
}

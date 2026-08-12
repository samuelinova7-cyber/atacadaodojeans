const SUMMER_VIDEO = 'https://res.cloudinary.com/gu3r4btn/video/upload/v1786492116/SnapInsta.to_AQOXJktgynC9aUGqwM0ZhTZi5X1K5yvIWoxunkvtGlRE6QlrQttSAs4C169P7jpYWEh5Xut7nGaLEjyiPlODr1qA_ej7sqv.mp4';

export default function SummerVideoSection() {
  return (
    <section className="py-16 px-4 bg-amber-50 text-gray-900 relative overflow-hidden" id="verao-video">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <span className="text-xs uppercase tracking-widest bg-amber-200 text-amber-900 px-4 py-1.5 rounded-full font-bold">
          Silent Summer • Verão
        </span>

        <h2 className="text-3xl md:text-5xl font-extrabold text-amber-950">
          Coleção Verão em Movimento
        </h2>

        <p className="text-amber-900 max-w-lg mx-auto text-base md:text-lg">
          Vestidos leves, macacões fluídos e o melhor da moda praia para os seus dias ensolarados.
        </p>

        <div className="max-w-sm md:max-w-md mx-auto rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-black aspect-[9/16]">
          <video
            src={SUMMER_VIDEO}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

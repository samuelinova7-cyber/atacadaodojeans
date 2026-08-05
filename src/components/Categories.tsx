export default function Categories() {
  const categories = [
    { name: 'ELAS', desc: 'Moda feminina casual' },
    { name: 'BELEZA', desc: 'Cuidados e bem-estar' },
    { name: 'DENIM', desc: 'Moda jeans' },
    { name: 'VERÃO 26', desc: 'Tendências de estação' },
    { name: 'MOVIMENTO', desc: 'Linha fitness' },
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <h2 className="text-3xl font-bold text-center mb-12">Categorias em Destaque</h2>
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-6">
        {categories.map((c) => (
          <div key={c.name} className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition">
            <h3 className="font-bold text-lg mb-2">{c.name} //</h3>
            <p className="text-sm text-gray-600">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

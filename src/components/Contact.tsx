export default function Contact() {
  const contacts = [
    { name: 'Atendimento Geral (Envio Brasil)', phone: '(79) 99985-0333' },
    { name: 'Aracaju / SE', phone: '(79) 99985-0333' },
    { name: 'São Miguel dos Campos / AL', phone: '(82) 99182-2469' },
    { name: 'Maceió / AL', phone: '(82) 99615-8812' },
    { name: 'Campina Grande / PB', phone: '(83) 98617-6072' },
  ];

  return (
    <section className="py-16 px-4 bg-gray-50" id="contato">
      <h2 className="text-3xl font-bold text-center mb-12">Canais de Atendimento</h2>
      <div className="max-w-2xl mx-auto grid gap-4">
        {contacts.map((c) => (
          <div key={c.name} className="flex justify-between items-center bg-white p-4 rounded shadow-sm">
            <span className="font-semibold">{c.name}</span>
            <a href={`https://wa.me/${c.phone.replace(/\D/g, '')}`} className="text-blue-600 font-bold hover:underline">
              {c.phone}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

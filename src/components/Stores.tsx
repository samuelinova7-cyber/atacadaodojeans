import { useState } from 'react';
import FAQ from './FAQ';

const stores = [
  { city: 'Aracaju / SE', addr: 'Calçadão São Cristóvão, 45 — Centro', map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.5891461944525!2d-37.0514967!3d-10.9135081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x71ab3b2f5686057%3A0x67cf296f8c2e99d!2sCal%C3%A7ad%C3%A3o%20S%C3%A3o%20Crist%C3%B3v%C3%A3o%2C%2045%20-%20Centro%2C%20Aracaju%20-%20SE%2C%2049010-000!5e0!3m2!1sen!2sbr!4v1722820000000!5m2!1sen!2sbr' },
  { city: 'Maceió / AL', addr: 'Rua Dois de Dezembro, 103 — Centro', map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3923.411648083838!2d-35.7351658!3d-9.6672322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x70145c2ea0f4d35%3A0x897f0ef8e0c6085a!2sRua%20Dois%20de%20Dezembro%2C%20103%20-%20Centro%2C%20Macei%C3%B3%20-%20AL%2C%2057020-330!5e0!3m2!1sen!2sbr!4v1722820000000!5m2!1sen!2sbr' },
  { city: 'São Miguel dos Campos / AL', addr: 'Praça do Relógio — Centro', map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.730335028087!2d-36.1065666!3d-9.7828062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x701625f4ef1f0d3%3A0x6b5e0c6550974d0e!2sPra%C3%A7a%20do%20Rel%C3%B3gio%20-%20Centro%2C%20S%C3%A3o%20Miguel%20dos%20Campos%20-%20AL%2C%2057240-000!5e0!3m2!1sen!2sbr!4v1722820000000!5m2!1sen!2sbr' },
  { city: 'Campina Grande / PB', addr: 'Rua Maciel Pinheiro, 118 — Centro', map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.859062085732!2d-35.882196!3d-7.228498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ac1c2a1a2b3c4d%3A0x5e6f7a8b9c0d1e2f!2sRua%20Maciel%20Pinheiro%2C%20118%20-%20Centro%2C%20Campina%20Grande%20-%20PB%2C%2058400-000!5e0!3m2!1sen!2sbr!4v1722820000000!5m2!1sen!2sbr' },
];

export default function Stores() {
  const [selected, setSelected] = useState(0);

  return (
    <>
      <section className="py-16 px-4 bg-white" id="lojas">
        <h2 className="text-3xl font-bold text-center mb-12">Nossas Lojas Físicas</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            {stores.map((s, i) => (
              <div key={s.city} className={`p-4 rounded-lg cursor-pointer border-2 transition ${selected === i ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}`} onClick={() => setSelected(i)}>
                <h3 className="font-bold">{s.city}</h3>
                <p className="text-sm text-gray-600">{s.addr}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-100 rounded-lg overflow-hidden h-96 flex flex-col">
            <iframe src={stores[selected].map} className="w-full h-full" allowFullScreen loading="lazy"></iframe>
            <a href="https://search.google.com/local/writereview?placeid=ChIJ-..." target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white text-center py-3 font-bold shine">Avaliar Unidade</a>
          </div>
        </div>
      </section>
      <FAQ />
    </>
  );
}

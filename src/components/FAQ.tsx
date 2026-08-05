import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqItems = [
  { q: 'Qual o horário de funcionamento das lojas?', a: 'O horário pode variar por unidade. Consulte o WhatsApp de cada loja para confirmar.' },
  { q: 'Posso comprar online?', a: 'Sim, atendemos pedidos via WhatsApp com envio para todo o Brasil.' },
  { q: 'Quais as formas de pagamento aceitas?', a: 'Aceitamos dinheiro, cartão de crédito/débito e PIX (consulte condições de cada unidade).' },
  { q: 'Como posso acompanhar meu pedido?', a: 'O acompanhamento é feito diretamente com a loja que realizou o seu atendimento via WhatsApp.' },
  { q: 'Tem troca de mercadoria?', a: 'Sim, realizamos trocas de acordo com a política interna da empresa. Consulte a loja onde realizou a compra.' },
  { q: 'Qual o prazo de entrega?', a: 'O prazo de entrega depende da região e da transportadora escolhida.' },
  { q: 'As lojas possuem estacionamento?', a: 'Algumas unidades possuem parcerias ou estacionamento próprio. Verifique com a loja de sua preferência.' },
  { q: 'Como faço para trabalhar no Atacadão do Jeans?', a: 'Envie seu currículo para o nosso RH através do e-mail oficial ou entregue em uma de nossas unidades.' },
  { q: 'Vocês vendem apenas atacado?', a: 'Atendemos tanto atacado quanto varejo, oferecendo opções para todos os tipos de clientes.' },
  { q: 'A loja é segura para compras?', a: 'Sim, o Atacadão do Jeans é uma rede consolidada com várias lojas físicas e prezamos pela confiança de nossos clientes.' },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 px-4 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12">Perguntas Frequentes</h2>
      <div className="max-w-3xl mx-auto space-y-4">
        {faqItems.map((item, i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200">
            <button 
              className="w-full text-left p-4 flex justify-between items-center font-semibold"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              {item.q}
              {openIndex === i ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            {openIndex === i && (
              <div className="p-4 pt-0 text-gray-600 border-t border-gray-100">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

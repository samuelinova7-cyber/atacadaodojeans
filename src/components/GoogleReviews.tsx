import { motion } from 'motion/react';
import { Star, ThumbsUp } from 'lucide-react';
import { useState } from 'react';

const reviews = [
  { name: 'Ilson Francisco', text: 'Muito boa loja atendimento bacana sai de lá satisfeito', rating: 5 },
  { name: 'Raimundo Araujo de Jesus', text: 'Muita roupa boa. Os preços são um tanto altos, para uma loja de bairro.', rating: 4 },
  { name: 'Nath Gush', text: 'Tem roupas bonitas e de qualidade porem é muito caro, atendimento bom.', rating: 3 },
  { name: 'Leôncio Santos', text: 'Os melhores preços da cidade vou lá amanhã comprar de novo.', rating: 5 },
  { name: 'Vailde Tenorio', text: 'Ótimos preços e excelente qualidade dos produtos', rating: 5 },
  { name: 'Márcia Dória', text: 'Muita variedade em jeans. Preço normal. Não aceita PIX.', rating: 2 },
  { name: 'Diego Cavalcante', text: 'A frente da loja uma beleza mas o atendimento deixa desejar', rating: 2 },
  { name: 'Luciana Marinho da silva', text: 'Excelente,tem tudo que eu quero !!', rating: 5 },
];

export default function GoogleReviews() {
  const [likedReviews, setLikedReviews] = useState<number[]>([]);

  const toggleLike = (index: number) => {
    setLikedReviews(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  return (
    <section className="py-16 bg-white overflow-hidden" id="avaliacoes">
      <h2 className="text-3xl font-bold text-center mb-12">Avaliações do Google</h2>
      
      <div className="max-w-2xl mx-auto text-center mb-12 px-4">
        <p className="text-lg text-gray-700 mb-6">
          Sua opinião é fundamental para nós! Ao avaliar nossa loja no Google, você nos ajuda a melhorar cada dia mais e facilita para que outros clientes conheçam a qualidade do nosso atendimento e produtos.
        </p>
        <a 
          href="https://search.google.com/local/writereview?placeid=ChIJ-..." 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shine hover:bg-blue-700 transition-all"
        >
          Avaliar no Google
        </a>
      </div>

      <motion.div 
        className="flex gap-6"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        {[...reviews, ...reviews].map((review, i) => (
          <div key={i} className="w-80 flex-shrink-0 bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-1 text-yellow-400 mb-2">
              {[...Array(review.rating)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
            </div>
            <p className="text-gray-700 mb-4 font-medium italic">"{review.text}"</p>
            <div className="flex justify-between items-center text-sm font-semibold">
              <span>{review.name}</span>
              <button onClick={() => toggleLike(i)} className={`flex items-center gap-1 ${likedReviews.includes(i) ? 'text-blue-600' : 'text-gray-400'}`}>
                <ThumbsUp size={16} /> {likedReviews.includes(i) ? '1' : '0'}
              </button>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

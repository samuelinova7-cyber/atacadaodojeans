import { Phone, Menu } from 'lucide-react';
import * as motion from 'motion/react-client';

export default function Header() {
  return (
    <header className="sticky top-0 z-50">
      {/* Faixa Informativa Correndo */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 text-white text-xs font-semibold py-2.5 overflow-hidden border-b border-blue-500/30 shadow-inner">
        <div className="animate-marquee flex gap-12 whitespace-nowrap">
          <span>✨ ATACADÃO DO JEANS — Moda, Estilo e Atacado com Envio para Todo o Brasil ✨</span>
          <span>🚚 Peça Pelo WhatsApp com Atendimento Rápido</span>
          <span>📍 Lojas Físicas em Aracaju/SE, Maceió/AL, São Miguel dos Campos/AL e Campina Grande/PB</span>
          <span>⭐ Lançamento Linha de Luxo & Coleção Verão</span>
          <span>✨ ATACADÃO DO JEANS — Moda, Estilo e Atacado com Envio para Todo o Brasil ✨</span>
          <span>🚚 Peça Pelo WhatsApp com Atendimento Rápido</span>
          <span>📍 Lojas Físicas em Aracaju/SE, Maceió/AL, São Miguel dos Campos/AL e Campina Grande/PB</span>
          <span>⭐ Lançamento Linha de Luxo & Coleção Verão</span>
        </div>
      </div>

      <nav className="bg-white shadow-sm px-4 py-4 flex justify-between items-center max-w-7xl mx-auto">
        <motion.img 
          src="https://res.cloudinary.com/mcmdjnsb/image/upload/v1785894678/WhatsApp_Image_2026-08-04_at_10.46.41_PM_q9v6ui.jpg" 
          alt="ADJ Logo" 
          className="h-12 w-12 rounded-full object-cover"
          animate={{ scale: [1, 1.05, 1], filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="hidden md:flex gap-6 text-gray-700 font-medium">
          <a href="#inicio" className="hover:text-blue-600 transition">Início</a>
          <a href="#atemporal" className="hover:text-blue-600 transition">Look Atemporal</a>
          <a href="#colecoes" className="hover:text-blue-600 transition">Coleções</a>
          <a href="#masculino" className="hover:text-blue-600 transition">Masculino</a>
          <a href="#linha-luxo" className="hover:text-amber-600 font-semibold transition">Linha Luxo</a>
          <a href="#lojas" className="hover:text-blue-600 transition">Lojas</a>
        </div>
        <button className="md:hidden">
          <Menu />
        </button>
        <a href="#contato" className="bg-green-500 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-green-600 shine font-medium">
          <Phone size={16} /> WhatsApp
        </a>
      </nav>
    </header>
  );
}

import { Phone, Menu } from 'lucide-react';
import * as motion from 'motion/react-client';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <motion.img 
          src="https://res.cloudinary.com/mcmdjnsb/image/upload/v1785894678/WhatsApp_Image_2026-08-04_at_10.46.41_PM_q9v6ui.jpg" 
          alt="ADJ Logo" 
          className="h-12 w-12 rounded-full object-cover"
          animate={{ scale: [1, 1.05, 1], filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="hidden md:flex gap-6 text-gray-700">
          <a href="#inicio" className="hover:text-blue-600">Início</a>
          <a href="#colecoes" className="hover:text-blue-600">Coleções</a>
          <a href="#lojas" className="hover:text-blue-600">Lojas & Contato</a>
        </div>
        <button className="md:hidden">
          <Menu />
        </button>
        <a href="#contato" className="bg-green-500 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-green-600 shine">
          <Phone size={16} /> WhatsApp
        </a>
      </nav>
    </header>
  );
}

import { Phone } from 'lucide-react';

export default function FloatingWhatsAppButton() {
  return (
    <a 
      href="https://wa.me/5579999850333" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-600 transition-all shine"
    >
      <Phone size={20} />
      <span className="font-semibold text-sm">Falar com atendimento geral</span>
    </a>
  );
}

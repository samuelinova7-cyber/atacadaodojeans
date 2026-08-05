import * as motion from 'motion/react-client';

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-12 px-4 text-center">
      <motion.img 
          src="https://res.cloudinary.com/mcmdjnsb/image/upload/v1785894678/WhatsApp_Image_2026-08-04_at_10.46.41_PM_q9v6ui.jpg" 
          alt="ADJ Logo" 
          className="h-16 w-16 rounded-full mx-auto mb-4 object-cover"
          animate={{ scale: [1, 1.05, 1], filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      <p className="mb-4">Instagram: @lojasadj</p>
      <p className="text-sm text-blue-200">ATACADÃO DO JEANS - LOJAS ADJ ® | Todos os direitos reservados.</p>
    </footer>
  );
}

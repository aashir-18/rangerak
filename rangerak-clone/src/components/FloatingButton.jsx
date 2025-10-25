import { MessageCircle } from 'lucide-react';

const FloatingButton = () => {
  return (
    <a
      href="/contact-us"
      className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-teal-600 hover:bg-teal-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 group"
      aria-label="Contact us"
    >
      <MessageCircle className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
    </a>
  );
};

export default FloatingButton;

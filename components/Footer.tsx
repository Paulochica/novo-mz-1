import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white/60 py-10 border-t border-brand-light/20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-center md:text-left">
            <h5 className="text-white font-bold text-lg mb-1">Papelaria Mzungu</h5>
            <p className="text-sm">© {new Date().getFullYear()} Todos os direitos reservados.</p>
          </div>

          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-white transition-colors p-2 hover:bg-brand-light/20 rounded-full">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-white transition-colors p-2 hover:bg-brand-light/20 rounded-full">
              <Instagram size={20} />
            </a>
            <a href="#" className="hover:text-white transition-colors p-2 hover:bg-brand-light/20 rounded-full">
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
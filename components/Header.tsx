import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine header classes based on scroll state or if menu is open
  const headerClasses = isScrolled || isMenuOpen
    ? 'bg-brand-dark/95 backdrop-blur-sm border-b border-brand-light shadow-lg'
    : 'bg-brand-red shadow-none border-b border-transparent';

  const paddingClasses = isScrolled ? 'py-3' : 'py-5';

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${headerClasses}`}>
      <div className={`container mx-auto px-4 flex justify-between items-center transition-all duration-300 ${paddingClasses}`}>
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <ShoppingBag className="w-8 h-8 text-white" />
          <h1 className="text-2xl font-bold tracking-tight">Papelaria Mzungu</h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 font-medium">
          <a href="#produtos" className="hover:text-brand-light transition-colors">Produtos</a>
          <a href="#contacto" className="hover:text-brand-light transition-colors">Contacto</a>
          <a 
            href="https://wa.me/258840000000" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full transition-all transform hover:scale-105 shadow-md"
          >
            <Phone size={18} />
            <span>WhatsApp</span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-white hover:bg-brand-light rounded-md transition-colors"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-brand-dark border-t border-brand-light p-4 shadow-xl">
          <div className="flex flex-col space-y-4">
            <a 
              href="#produtos" 
              className="block py-2 px-4 hover:bg-brand-red rounded transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Produtos
            </a>
            <a 
              href="#contacto" 
              className="block py-2 px-4 hover:bg-brand-red rounded transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contacto
            </a>
            <a 
              href="https://wa.me/258840000000" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-green-500 text-white px-4 py-3 rounded-md w-full justify-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <Phone size={20} />
              <span>Fale no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
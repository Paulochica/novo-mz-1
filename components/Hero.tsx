import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative py-20 md:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503951914875-452162b7f30e?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
      <div className="container mx-auto max-w-4xl text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Qualidade Escolar e <br className="hidden md:block" />Material de Escritório
        </h2>
        <p className="text-xl md:text-2xl mb-10 text-white/90 max-w-2xl mx-auto">
          Tudo o que precisa para o seu sucesso académico e profissional, aqui em Moçambique.
        </p>
        <a 
          href="#produtos" 
          className="inline-flex items-center space-x-2 bg-white text-brand-red font-bold px-8 py-4 rounded-full shadow-lg hover:bg-gray-100 transition-all transform hover:-translate-y-1 hover:shadow-xl"
        >
          <span>Ver Catálogo</span>
          <ArrowRight size={20} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
import React from 'react';
import { Product } from '../types';
import { ShoppingCart } from 'lucide-react';

const products: Product[] = [
  {
    id: 1,
    title: "Caderno Universitário",
    price: 350,
    category: "Escolar",
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Kit Canetas Esferográficas",
    price: 150,
    category: "Escrita",
    imageUrl: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Mochila Escolar Resistente",
    price: 1200,
    category: "Acessórios",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Calculadora Científica",
    price: 850,
    category: "Eletrónicos",
    imageUrl: "https://images.unsplash.com/photo-1574607383476-f517b260d35b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "Estojo de Pintura 24 Cores",
    price: 450,
    category: "Artes",
    imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Organizador de Mesa",
    price: 600,
    category: "Escritório",
    imageUrl: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=800&q=80"
  }
];

const ProductList: React.FC = () => {
  return (
    <section id="produtos" className="py-16 bg-white text-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-red mb-4">Nossos Produtos</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Confira nossa seleção especial com os melhores preços de Maputo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow border border-gray-100 group"
            >
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img 
                  src={product.imageUrl} 
                  alt={product.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {product.category}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800">{product.title}</h3>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-2xl font-bold text-brand-red">{product.price.toLocaleString('pt-MZ')} MT</span>
                  <button className="p-2 bg-gray-100 text-brand-red rounded-full hover:bg-brand-red hover:text-white transition-colors" aria-label="Adicionar ao carrinho">
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductList;
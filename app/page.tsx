'use client';

import Link from 'next/link';
import Navbar from './components/Navbar';
import { useEffect, useState } from 'react';

interface Product {
  IdProduct: string;
  Reference: string;
  Description: {
    Title: string;
  };
  Media: {
    Images: {
      product_small?: Array<{ Src: string; Position: number }>;
    };
  };
  Price: {
    RegularPrice: {
      PriceTaxIncl: number;
    };
  };
  SEO: {
    URL: string;
  };
}

interface ApiResponse {
  TotalProduct: number;
  Products: Product[];
}

export default function Home() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/digipart/products')
      .then((res) => res.json())
      .then((response) => {
        setData(response);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <main className="p-5">
        <h1>Nouveautes</h1>
        <p>Chargement...</p>
      </main>
    );
  }

  if (!data) {
    return (
      <section className="p-5">
        <h1>Nouveautes</h1>
        <p>Erreur</p>
      </section>
    );
  }

  return (
    <>
    <Navbar />
    <article className="py-10 px-5 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
        <div>
          <h1 className="text-[32px] mb-2.5 font-semibold">
            Nouveautes
          </h1>
          <p className="text-gray-600 text-sm">
            {data.TotalProduct} produits au total
          </p>
        </div>

        {/* Filtres */}
        <div className="flex gap-3 mt-4 md:mt-0">
          {/* taille */}
          <select className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-300">
            <option value="">Taille</option>
            <option value="2">2 (42/44)</option>
            <option value="4">4 (46/48)</option>
            <option value="6">6 (50/52)</option>
            <option value="8">8 (54/56)</option>
          </select>

          {/* prix */}
          <select className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-300">
            <option value="">Prix</option>
            <option value="asc">Prix croissant</option>
            <option value="desc">Prix décroissant</option>
            <option value="0-50">0€ - 50€</option>
            <option value="50-100">50€ - 100€</option>
            <option value="100-150">100€ - 150€</option>
            <option value="150+">150€ et plus</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-6 tracking-widest">
        {data.Products?.map((product) => {
          const image = product.Media?.Images?.product_small?.[0]?.Src;
          
          return (
            <Link href={`/produit/${product.IdProduct}`} key={product.IdProduct} className="group relative flex-[0_0_calc(25%-18px)] min-w-[280px] h-[500px] rounded-xl overflow-hidden cursor-pointer">
              {image && ( <img src={image} alt={product.Description?.Title || 'Produit'} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"/> )}

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-5 pt-20">
                <h3 className="text-[15px] font-medium mb-2 leading-snug text-white">{product.Description?.Title}</h3>
                <p className="text-[8px] text-gray-300 mb-3">Réf: {product.Reference}</p>
                <p className="text-[22px] font-semibold text-white">{product.Price?.RegularPrice?.PriceTaxIncl?.toFixed(2)} €</p>
              </div>
            </Link>
          );
        })}
      </div>
    </article>
    </>
  );
}

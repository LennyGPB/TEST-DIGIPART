'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '@/app/components/Navbar';
import Image from 'next/image';

interface ProductDetail {
  IdProduct: string;
  Reference: string;
  Description: {
    Title: string;
    Description: string;
    DescriptionShort: string;
  };
  Media: {
    Images: {
      product_large?: Array<{ Src: string }>;
    };
  };
  Price: {
    RegularPrice: {
      PriceTaxIncl: number;
    };
  };
  Variant?: Array<{
    EAN13: number;
    Quantity: number;
    Available: boolean;
    Combination?: {
      IdProductAttribute: number;
      Attributes?: Array<{
        AttributeName: string;
        GroupName: string;
      }>;
    };
  }>;
}

export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  useEffect(() => {
    if (params.id) {
      fetch(`/api/digipart/product/${params.id}`)
        .then((res) => res.json())
        .then((data) => {
          setProduct(data);
          setLoading(false);
        })
        .catch((error) => {
          console.error(error);
          setLoading(false);
        });
    }
  }, [params.id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="p-5 max-w-[1400px] mx-auto">
          <p>Chargement...</p>
        </main>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="p-5 max-w-[1400px] mx-auto">
          <p>Produit non trouvé.</p>
        </main>
      </>
    );
  }

  // Extraire les couleurs et tailles uniques
  const colors = Array.from(
    new Set(
      product.Variant?.map(
        (v) =>
          v.Combination?.Attributes?.find((a) => a.GroupName === 'Color')
            ?.AttributeName
      ).filter(Boolean)
    )
  );

  const sizes = Array.from(
    new Set(
      product.Variant?.map(
        (v) =>
          v.Combination?.Attributes?.find((a) => a.GroupName === 'Size')
            ?.AttributeName
      ).filter(Boolean)
    )
  );

  const image = product.Media?.Images?.product_large?.[0]?.Src;

  const toggleAccordion = (section: string) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };

  return (
    <>
      <Navbar />
      <main className="py-10 px-5 max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1">
            {image && (
              <div className="relative w-full aspect-[3/4] bg-gray-100 rounded-2xl overflow-hidden">
                <img src={image} alt={product.Description?.Title} className="w-full h-full object-cover"/>
              </div>
            )}
          </div>

          <div className="flex-1 lg:pl-8">
            <h1 className="text-3xl font-semibold mb-4">{product.Description?.Title}</h1>
            <p className="text-sm text-gray-600 mb-4">Réf: {product.Reference}</p>
            <p className="text-3xl font-bold mb-8">{product.Price?.RegularPrice?.PriceTaxIncl?.toFixed(2)} €</p>

            {colors.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">Couleur</label>
                <div className="flex gap-3">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color || '')}
                      className={`px-4 py-2 text-sm border rounded-lg transition-colors ${
                        selectedColor === color
                          ? 'border-gray-900 bg-gray-900 text-white'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {sizes.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">Taille</label>
                <div className="flex flex-wrap gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size || '')}
                      className={`px-4 py-2 text-sm border rounded-lg transition-colors ${
                        selectedSize === size
                          ? 'border-gray-900 bg-gray-900 text-white'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button className="w-full py-4 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors mb-8">Ajouter au panier</button>

            {/* Accordéons */}
            <div className="border-t border-gray-200">
              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleAccordion('description')}
                  className="w-full py-4 flex items-center justify-between text-left font-medium hover:bg-gray-50 transition-colors"
                >
                  <span>Description</span>
                  <svg
                    className={`w-5 h-5 transition-transform ${
                      openAccordion === 'description' ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {openAccordion === 'description' && (
                  <div
                    className="pb-4 text-sm text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: product.Description?.Description || '',
                    }}
                  />
                )}
              </div>

              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleAccordion('composition')}
                  className="w-full py-4 flex items-center justify-between text-left font-medium hover:bg-gray-50 transition-colors"
                >
                  <span>Composition & Entretien</span>
                  <svg
                    className={`w-5 h-5 transition-transform ${
                      openAccordion === 'composition' ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {openAccordion === 'composition' && (
                  <div
                    className="pb-4 text-sm text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: product.Description?.DescriptionShort || '',
                    }}
                  />
                )}
              </div>

              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleAccordion('livraison')}
                  className="w-full py-4 flex items-center justify-between text-left font-medium hover:bg-gray-50 transition-colors"
                >
                  <span>Livraison & Retours</span>
                  <svg
                    className={`w-5 h-5 transition-transform ${
                      openAccordion === 'livraison' ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {openAccordion === 'livraison' && (
                  <div className="pb-4 text-sm text-gray-700 leading-relaxed">
                    <p className="mb-2">
                      <strong>Livraison standard :</strong> 3-5 jours ouvrés
                    </p>
                    <p>
                      <strong>Retours :</strong> Vous disposez de 30 jours pour
                      retourner votre article.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

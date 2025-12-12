import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="tracking-widest m-5 rounded-2xl flex items-center justify-between px-6 py-4 bg-gray-50 border border-gray-200">
      <div className="flex items-center">  
        <Link href="/"><Image src="/logo_jmp.svg" alt="Logo" width={120} height={40} className="h-10 w-auto"/></Link>
      </div>

      <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-700">
        <a href="#" className="hover:text-gray-900 transition-colors font-black">
          Nouveautes
        </a>
        <a href="#" className="hover:text-gray-900 transition-colors">
          Collection
        </a>
        <a href="#" className="hover:text-gray-900 transition-colors">
          Shop the Look
        </a>
        <a href="#" className="hover:text-gray-900 transition-colors">
          Boutique
        </a>
        <a href="#" className="hover:text-gray-900 transition-colors">
          Univers
        </a>
      </div>

      <div className="flex items-center gap-4">
        <button 
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-5 w-5 text-gray-600" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
            />
          </svg>
        </button>

        <a href="#" className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 rounded-lg transition-colors">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-5 w-5" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
            />
          </svg>
        </a>

        <button className="lg:hidden p-2 hover:bg-gray-200 rounded-lg transition-colors">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-6 w-6 text-gray-600" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M4 6h16M4 12h16M4 18h16" 
            />
          </svg>
        </button>
      </div>
    </nav>
  );
}
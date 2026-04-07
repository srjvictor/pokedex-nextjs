'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Search() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/pokemon/${query.toLowerCase().trim()}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="mb-12 flex justify-center px-4 w-full max-w-2xl mx-auto relative">
      <input
        type="text"
        placeholder="Busque por nome ou ID..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full pl-6 pr-32 py-4 text-gray-700 bg-white rounded-full shadow-sm border border-gray-200 focus:outline-none focus:ring-4 focus:ring-red-500/20 focus:border-red-500 transition-all text-lg"
      />
      <button 
        type="submit" 
        className="absolute right-2 top-2 bottom-2 bg-red-600 text-white px-8 rounded-full hover:bg-red-700 transition-all duration-200 font-bold shadow-md hover:shadow-lg active:scale-95 flex items-center justify-center"
      >
        Buscar
      </button>
    </form>
  );
}
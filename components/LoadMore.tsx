'use client';

import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { fetchPokemons } from '@/app/actions';
import PokemonCard from './PokemonCard';

export default function LoadMore({ initialOffset }: { initialOffset: number }) {
  const { ref, inView } = useInView();
  const [pokemons, setPokemons] = useState<any[]>([]);
  const [offset, setOffset] = useState(initialOffset);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    if (inView && hasMore) {
      // Carrega os próximos 20
      fetchPokemons(offset).then((newData) => {
        if (newData.length === 0) {
          setHasMore(false);
        } else {
          setPokemons((prev) => [...prev, ...newData]);
          setOffset((prev) => prev + 20);
        }
      });
    }
  }, [inView, offset, hasMore]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 mt-8">
        {pokemons.map((pokemon: any) => (
          <PokemonCard key={pokemon.name} name={pokemon.name} url={pokemon.url} />
        ))}
      </div>

      <div ref={ref} className="flex justify-center mt-12 p-4">
        {hasMore ? (
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-400 text-sm font-medium">A procurar mais Pokémons...</p>
          </div>
        ) : (
          <p className="text-gray-500 font-bold italic">Estás apanhado! Já vimos todos.</p>
        )}
      </div>
    </>
  );
}
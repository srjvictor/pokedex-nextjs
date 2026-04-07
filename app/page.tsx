import PokemonCard from '@/components/PokemonCard';
import Search from '@/components/Search';
import LoadMore from '@/components/LoadMore';

export default async function Home() {
  const limit = 20;
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=0`);
  const data = await res.json();

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center mb-10">
          <div className="w-20 h-20 bg-red-600 rounded-full border-8 border-white shadow-lg mb-4 flex items-center justify-center relative overflow-hidden">
             <div className="absolute w-full h-2 bg-white top-1/2 -translate-y-1/2"></div>
             <div className="absolute w-6 h-6 bg-white rounded-full border-4 border-red-600 z-10"></div>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500 tracking-tight text-center pb-2">
            PokéDex
          </h1>
        </div>
        
        <Search />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {data.results.map((pokemon: any) => (
            <PokemonCard key={pokemon.name} name={pokemon.name} url={pokemon.url} />
          ))}
        </div>

        <LoadMore initialOffset={limit} />
      </div>
    </main>
  );
}
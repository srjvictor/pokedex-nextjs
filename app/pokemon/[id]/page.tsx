import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const typeColors: { [key: string]: string } = {
  normal: 'bg-gray-400', fire: 'bg-orange-500', water: 'bg-blue-500',
  electric: 'bg-yellow-400', grass: 'bg-green-500', ice: 'bg-cyan-400',
  fighting: 'bg-red-600', poison: 'bg-purple-500', ground: 'bg-yellow-600',
  flying: 'bg-indigo-400', psychic: 'bg-pink-500', bug: 'bg-lime-500',
  rock: 'bg-amber-700', ghost: 'bg-violet-600', dragon: 'bg-indigo-700',
  dark: 'bg-gray-800', steel: 'bg-slate-500', fairy: 'bg-pink-400',
};

export default async function PokemonDetails({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const resolvedParams = await params; 
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${resolvedParams.id}`);
  
  if (!res.ok) notFound(); 

  const pokemon = await res.json();
  
  const imageUrl = pokemon?.sprites?.other?.['official-artwork']?.front_default || '';
  
  const mainType = pokemon?.types?.[0]?.type?.name || 'normal';
  const bgColorClass = typeColors[mainType] || 'bg-gray-500';

  return (
    <main className={`min-h-screen ${bgColorClass} bg-opacity-20 p-6 flex items-center justify-center transition-colors duration-500`}>
      <div className="max-w-3xl w-full bg-white/90 backdrop-blur-xl rounded-[3rem] shadow-2xl overflow-hidden p-10 relative border border-white/50">
        
        <Link 
          href="/" 
          className="absolute top-8 left-8 text-gray-400 hover:text-gray-800 font-bold flex items-center gap-2 transition-colors bg-white px-4 py-2 rounded-full shadow-sm hover:shadow-md"
        >
          &larr; Voltar
        </Link>
        
        <div className="flex flex-col items-center mt-4">
          <span className="text-3xl text-gray-300 font-black mb-2 tracking-widest drop-shadow-sm">
            #{String(pokemon.id).padStart(3, '0')}
          </span>
          <h1 className="text-6xl font-black capitalize text-gray-800 mb-6 tracking-tight drop-shadow-sm">
            {pokemon.name}
          </h1>

          <div className="relative w-80 h-80 mb-10 group">
            <div className={`absolute inset-0 ${bgColorClass} opacity-20 rounded-full blur-3xl group-hover:opacity-40 transition-opacity duration-500`}></div>
            {imageUrl && (
              <Image 
                src={imageUrl} 
                alt={pokemon.name} 
                fill 
                className="object-contain p-4 drop-shadow-2xl group-hover:scale-110 transition-transform duration-500"
                priority
              />
            )}
          </div>

          <div className="flex gap-4 mb-10">
            {pokemon?.types?.map((t: any) => (
              <span 
                key={t.type.name} 
                className={`${typeColors[t.type.name] || 'bg-gray-500'} px-6 py-2 text-white rounded-full text-sm font-black capitalize shadow-lg tracking-wide`}
              >
                {t.type.name}
              </span>
            ))}
          </div>

          <div className="w-full bg-gray-50 p-8 rounded-3xl border border-gray-100">
            <h3 className="text-center text-sm text-gray-400 uppercase tracking-widest font-extrabold mb-6">Status Base</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              {pokemon?.stats?.map((s: any) => (
                <li key={s.stat.name} className="flex justify-between items-center group">
                  <span className="text-sm font-bold text-gray-500 capitalize group-hover:text-gray-800 transition-colors">
                    {s.stat.name.replace('-', ' ')}
                  </span>
                  <div className="flex items-center gap-3 w-1/2 justify-end">
                    <span className="font-black text-gray-900 text-lg w-8 text-right">{s.base_stat}</span>
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${bgColorClass} rounded-full`} 
                        style={{ width: `${Math.min((s.base_stat / 150) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
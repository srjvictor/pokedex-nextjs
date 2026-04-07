import Image from 'next/image';

interface PokemonCardProps {
  name: string;
  url: string;
}

export default function PokemonCard({ name, url }: PokemonCardProps) {
  const id = url.split('/').filter(Boolean).pop();
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  return (
    <a href={`/pokemon/${id}`} className="block h-full w-full">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-6 flex flex-col items-center cursor-pointer border border-white/50 group h-full">
        <div className="relative w-36 h-36 mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 drop-shadow-lg">
          <Image 
            src={imageUrl} 
            alt={name} 
            fill 
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 128px"
          />
        </div>
        <span className="text-xs font-bold text-gray-400 mb-1 tracking-widest">#{id?.padStart(3, '0')}</span>
        <h2 className="text-xl font-extrabold capitalize text-gray-800">{name}</h2>
      </div>
    </a>
  );
}
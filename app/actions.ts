'use server'

export async function fetchPokemons(offset: number) {
  const limit = 20;
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
  const data = await res.json();
  return data.results;
}
import { createSignal, For, Show } from 'solid-js';

import { FavoritePokemonCard } from './FavoritePokemonCard';
import type { FavoritePokemon } from '@interfaces/pokemon.interface';

const getLocalStoragePokemons = (): FavoritePokemon[] => {
  return JSON.parse(localStorage.getItem('favorites') ?? '[]');
};

export const FavoritePokemons = () => {
  const [pokemons, setPokemons] = createSignal(getLocalStoragePokemons());

  const handleRemove = (pokemon: FavoritePokemon) => {
    const newPokemons = pokemons().filter((p) => p.id !== pokemon.id);
    localStorage.setItem('favorites', JSON.stringify(newPokemons));
    setPokemons(newPokemons);
  };

  if (pokemons().length === 0)
    return <p class="italic">You haven't saved any favorite Pokémon yet.</p>;

  return (
    <Show
      when={pokemons().length > 0}
      fallback={<p class="italic">You haven't saved any favorite Pokémon yet.</p>}
    >
      <ul class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6">
        {/* Note: Astro components can't be used directly inside an island.
      You can pass Astro components to an island through props, but the
      content will be static. */}
        <For each={pokemons()}>
          {(pokemon) => (
            <FavoritePokemonCard pokemon={pokemon} onRemove={() => handleRemove(pokemon)} />
          )}
        </For>
      </ul>
    </Show>
  );
};

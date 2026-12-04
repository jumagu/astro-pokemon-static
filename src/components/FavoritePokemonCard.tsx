import { type Component } from 'solid-js';

import { buildPokemonMediaAttrs } from '@helpers/pokemon';
import type { FavoritePokemon } from '@interfaces/pokemon.interface';

interface Props {
  pokemon: FavoritePokemon;
  onRemove?: () => void;
}

// Destructuring props breaks its reactivity
export const FavoritePokemonCard: Component<Props> = ({ pokemon, onRemove }) => {
  const { pokemonImgUrl, pokemonImgAlt, pokemonImgTransitionName } = buildPokemonMediaAttrs(
    pokemon.id,
    pokemon.name,
  );

  return (
    <li class="relative isolate p-3 border border-slate-500 rounded-2xl has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4">
      {/* The transition doesn't work when navigating back (to the favorites page)
      because the island the component runs in is `client:only`, so when the navigation
      happens, the component hasn't finished mounting and hydrating yet. */}
      <img
        src={pokemonImgUrl}
        alt={pokemonImgAlt}
        style={{ 'view-transition-name': pokemonImgTransitionName }}
      />

      <hr class="my-2 text-slate-600" />

      <div class="flex items-center justify-between">
        <h3 class="text-2xl font-semibold capitalize">
          <a
            href={`/pokemons/${pokemon.name}`}
            class="after:absolute after:inset-0 after:z-10 focus-visible:outline-none"
          >
            {pokemon.name}
          </a>
        </h3>
        <button
          class="text-red-400 font-semibold z-20 transition-colors cursor-pointer hover:text-red-500"
          onClick={onRemove}
        >
          Remove
        </button>
      </div>
    </li>
  );
};

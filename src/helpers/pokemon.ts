export const getPokemonIdByUrl = (pokemonUrl: string) => {
  return pokemonUrl.split('/').at(-2) || 'not-found';
};

export const buildPokemonMediaAttrs = (pokemonId: string | number, pokemonName: string) => {
  return {
    pokemonImgUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`,
    pokemonImgAlt: `Artwork of Pokemon ${pokemonName}`,
    pokemonImgTransitionName: `${pokemonName}-artwork`,
    pokemonAudioUrl: `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${pokemonId}.ogg`,
  };
};

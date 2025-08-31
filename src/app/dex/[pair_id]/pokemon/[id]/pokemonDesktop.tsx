import {
  Family,
  ListPokemon,
  Locations,
  Moveset,
  Pokemon,
} from "@/utils/types";

export function PokemonDesktop({
  pairId,
  pokemon,
  pokemonList,
  moveset,
  locations,
  family,
  forms,
}: {
  pairId: string;
  pokemon: Pokemon;
  pokemonList: ListPokemon[];
  moveset: Moveset | undefined;
  locations: Locations | undefined;
  family: Family | undefined;
  forms: number[] | undefined;
}) {
  return (
    <div>
      <div></div>
    </div>
  );
}

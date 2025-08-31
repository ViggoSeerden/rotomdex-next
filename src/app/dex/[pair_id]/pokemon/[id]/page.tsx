import Page from "@/components/pageComponent";
import { PokemonMobile } from "./pokemonMobile";
import { redirect } from "next/navigation";
import { GetPairs } from "@/components/navigation/gameText";
import {
  Family,
  ListPokemon,
  Locations,
  Moveset,
  Pokemon,
} from "@/utils/types";
import { PokemonDesktop } from "./pokemonDesktop";

export default async function PokemonPage({
  params,
}: {
  params: { pair_id: string; id: string };
}) {
  const urlParams = await params;
  const pairId = urlParams.pair_id;
  const pokemonId = urlParams.id;
  const { pokemon, pokemonList, moveset, locations, family, forms, pairs } =
    getData(pairId, Number(pokemonId));
  return (
    <Page
      pageName={`#${pokemon.national_id} ${pokemon.name}`}
      pageType="pokemon"
      pairId={pairId}
      itemId={Number(pokemonId)}
      pairs={pairs}
    >
      <div className="block md:hidden">
        <PokemonMobile
          pairId={pairId}
          pokemon={pokemon}
          pokemonList={pokemonList}
          moveset={moveset}
          locations={locations}
          family={family}
          forms={forms}
        />
      </div>
      <div className="hidden md:block overflow-y-hidden">
        <PokemonDesktop
          pairId={pairId}
          pokemon={pokemon}
          pokemonList={pokemonList}
          moveset={moveset}
          locations={locations}
          family={family}
          forms={forms}
        />
      </div>
    </Page>
  );
}

const getData = (pair_id: string, pokemon_id: number) => {
  const pokemonData: Pokemon[] = require(`../../../../../data/${pair_id}/pokemon.json`);
  const pokemonListData: ListPokemon[] = require(`../../../../../data/all/pokemon.json`);
  const movesetData: Moveset[] = require(`../../../../../data/${pair_id}/movesets.json`);
  const locationData: Locations[] = require(`../../../../../data/${pair_id}/locations.json`);
  const familyData: Family[] = require(`../../../../../data/${pair_id}/families.json`);
  const formData: number[][] =
    pair_id != "RB" && pair_id != "Ye" && pair_id != "GS" && pair_id != "Cr"
      ? require(`../../../../../data/${pair_id}/forms.json`)
      : [];

  const pokemon = pokemonData.find((p) => p.internal_id === pokemon_id);
  const pairs = pokemonListData.find((p) => p.id === pokemon_id)?.available_in;
  const moveset = movesetData.find((m) => m.pokemon_id === pokemon_id);
  const locations = locationData.find((l) => l.pokemon_id === pokemon_id);
  const family = familyData.find((f) => f.pokemon_ids.includes(pokemon_id));
  const forms = formData.find((f) => f.includes(pokemon_id));

  if (!pokemon || !pairs) {
    redirect(`/dex/${pair_id}/pokemon`);
  }

  const finalPairs = GetPairs();

  Object.keys(finalPairs).forEach((key) => {
    if (!pairs.includes(key)) {
      delete finalPairs[key];
    }
  });

  return {
    pokemon,
    pokemonList: pokemonListData,
    moveset,
    locations,
    family,
    forms,
    pairs: finalPairs,
  };
};

"use client";

import { BattleTab } from "@/components/data/battleTab";
import { DetailTab } from "@/components/data/detailTab";
import { GeneralTab } from "@/components/data/infoTab";
import TabBar from "@/components/navigation/tabs";
import type {
  Family,
  ListPokemon,
  Locations,
  Moveset,
  Pokemon,
} from "@/utils/types";
import { useState } from "react";

export function PokemonMobile({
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
  const [tab, setTab] = useState("General");

  return (
    <div className="h-[100vh] overflow-y-scroll">
      <TabBar setTab={setTab} currentTab={tab} />

      <div className="pt-[6vh]" />
      {tab === "General" ? (
        <GeneralTab
          pokemon={pokemon}
          pokemonList={pokemonList}
          family={family}
          forms={forms}
          pairId={pairId}
        />
      ) : tab === "Battle" ? (
        <BattleTab pokemon={pokemon} moveset={moveset!} pairId={pairId} />
      ) : (
        <DetailTab pokemon={pokemon} pairId={pairId} />
      )}
    </div>
  );
}

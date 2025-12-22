"use client";

import { BattleTab } from "@/components/data/battleTab";
import { DetailTab } from "@/components/data/detailTab";
import { MapForStage } from "@/components/data/evolutions";
import {
  Family,
  ListPokemon,
  Locations,
  Moveset,
  Pokemon,
} from "@/utils/types";
import Link from "next/link";
import { useState } from "react";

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
  const [shiny, setShiny] = useState(false);
  const audio = new Audio(
    `/sounds/${
      [
        "RB",
        "Ye",
        "GS",
        "Cr",
        "RS",
        "Em",
        "FRLG",
        "Co",
        "XD",
        "DP",
        "Pl",
        "HGSS",
        "BW",
        "B2W2",
      ].includes(pairId)
        ? "legacy/"
        : ""
    }${pokemon.national_id}.ogg`
  );

  const hasBaby = family?.family.some((m) => m.stage === -1);
  const hasSecondStage = family?.family.some((m) => m.stage === 2);
  const evoColumns =
    hasSecondStage || (hasBaby && family?.family.find((m) => m.stage === 1))
      ? 5
      : 3;
  const formColumns = forms && forms.length % 2 ? 3 : 2;

  return (
    <div className="flex flex-col overflow-y-scroll bg-detail-container-base h-[96vh]">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-0 bg-detail-container-base">
        <div className="col-span-1">
          <div className="bg-detail-background rounded-br-2xl flex flex-row justify-between p-[8px] text-detail-background-on">
            <div className="flex flex-col justify-center">
              {pokemon.national_id > 1 ? (
                <Link
                  href={`/dex/${pairId}/pokemon/${pokemon.national_id - 1}`}
                  className="material-symbols-outlined"
                >
                  chevron_left
                </Link>
              ) : (
                <div className="w-[24px]" />
              )}
            </div>
            <img
              src={`/images/pokemon/art/${shiny ? "shiny/" : ""}${
                pokemon.internal_id
              }.png`}
              width={445}
              height={445}
            />
            <div className="flex flex-col justify-between items-end">
              <div className="flex flex-row gap-2">
                <button
                  className={`w-[36px] h-[36px] rounded-[100px] ${
                    shiny
                      ? "bg-detail-container-2 text-white"
                      : "bg-white text-black"
                  }`}
                  onClick={() => setShiny(!shiny)}
                >
                  s
                </button>
                <button
                  className={`w-[36px] h-[36px] rounded-[100px] text-black bg-white active:text-white active:bg-detail-container-2`}
                  onClick={() => audio.play()}
                >
                  c
                </button>
              </div>
              {pokemon.national_id < 1025 ? (
                <Link
                  href={`/dex/${pairId}/pokemon/${pokemon.national_id + 1}`}
                  className="material-symbols-outlined"
                >
                  chevron_right
                </Link>
              ) : (
                <div className="w-[24px]" />
              )}
              <div />
            </div>
          </div>
          <div className=" min-h-[60vh] py-[32px] px-[8px] flex flex-col items-center gap-2 w-full">
            <p className="text-detail-container-on text-2xl mb-[16px]">
              {pokemon.category} Pokémon
            </p>
            <div className="grid grid-cols-2 gap-2 w-full">
              <div className="flex flex-col py-[8px] text-detail-container-on items-center bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl">
                <p className="text-[20px]">Types</p>
                <div className="flex flex-row justify-center mt-[4px]">
                  {pokemon.types.map((t) => (
                    <div
                      key={t}
                      className="flex flex-col items-center text-detail-container-on px-[16px] gap-1"
                    >
                      <img
                        src={`/images/icons/types/${t}.png`}
                        width={36}
                        height={36}
                      />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-center p-[8px] bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl text-detail-container-on">
                <p className="text-[20px]">Dimensions</p>
                <div className="flex flex-row justify-around gap-5 mt-[8px]">
                  <div>
                    <p>{pokemon.height.metric} m</p>
                    <p>{pokemon.height.imperial}&quot;</p>
                  </div>
                  <div className="border-1 border-white" />
                  <div>
                    <p>{pokemon.weight.metric} kg</p>
                    <p>{pokemon.weight.imperial} lbs</p>
                  </div>
                </div>
              </div>
            </div>
            {pokemon.entries.length > 0 && (
              <div className="flex flex-col gap-2 items-center p-[8px] bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl text-detail-container-on w-full">
                <p className="text-[20px]">
                  {pokemon.entries.length > 1 &&
                  pokemon.entries[0].text !== pokemon.entries[1].text
                    ? "Pokédex Entries"
                    : "Pokédex Entry"}
                </p>
                <p className="text-center">{pokemon.entries[0].text}</p>
                {pokemon.entries.length > 1 &&
                  pokemon.entries[0].text !== pokemon.entries[1].text && (
                    <>
                      <div className="border-1 border-white w-full" />
                      <p className="text-center">{pokemon.entries[1].text}</p>
                    </>
                  )}
              </div>
            )}
            {family && (
              <div className="flex flex-col gap-3 items-center p-[8px] bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl text-detail-container-on w-full">
                <p className="text-[20px]">Evolutionairy Family</p>
                <div
                  className={`grid gap-0`}
                  style={{
                    gridTemplateColumns: `repeat(${evoColumns}, minmax(0, 1fr))`,
                  }}
                >
                  {MapForStage(family.family, pairId, pokemonList)}
                </div>
              </div>
            )}
            {forms && (
              <div className="flex flex-col gap-3 items-center p-[8px] bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl text-detail-container-on w-full">
                <p className="text-[20px]">Alternate Forms</p>
                <div className={`grid grid-cols-${formColumns} gap-3`}>
                  {forms.map((id) => {
                    const p = pokemonList.find((p) => p.id == id)!;
                    return (
                      <Link
                        className="col-span-1 relative h-[130px] justify-center bg-detail-container-2 p-[8px] rounded-xl text-[14px] cursor-pointer"
                        key={p.id}
                        href={`/dex/${pairId}/pokemon/${p.id}`}
                      >
                        <div className="flex flex-col items-center">
                          <img
                            src={`/images/pokemon/art/${p.id}.png`}
                            width={65}
                          />
                          <p>{p.form_type}</p>
                          <div className="flex flex-row gap-2 mt-[0.5vh]">
                            {p.types.map((t, index) => (
                              <img
                                src={`/images/icons/types/${t}.png`}
                                width={18}
                                height={18}
                                key={`type-${index}-${p.id}`}
                              />
                            ))}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
        <BattleTab pokemon={pokemon} moveset={moveset!} pairId={pairId} />
        <DetailTab pokemon={pokemon} pairId={pairId} />
      </div>
    </div>
  );
}

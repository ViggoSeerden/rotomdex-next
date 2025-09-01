import { Pokemon } from "@/utils/types";
import { colorValues } from "@/utils/pokemonUtils";
import React from "react";

export function DetailTab({
  pokemon,
  pairId,
}: {
  pokemon: Pokemon;
  pairId: string;
}) {
  return (
    <div className="bg-detail-container-base min-h-[90vh] pt-[16px] pb-[24px] w-full px-[8px] flex flex-col items-center gap-2">
      <div className="flex flex-col items-start w-full py-[8px] px-[16px] bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl text-detail-container-on">
        <p className="text-[20px]">Weaknesses</p>
        <div className="grid grid-cols-5 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-6 2xl:grid-cols-7 gap-5 mt-[10px]">
          {pokemon.weaknesses.map((t) => (
            <div
              className="col-span-1 flex flex-col items-center justify-center"
              key={t}
            >
              <img
                src={`/images/icons/types/${t.replace("!", "")}.png`}
                width={44}
                height={44}
              />
              <p className="text-center w-[100px]">{t.replace("!", " (4x)")}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-start w-full py-[8px] px-[16px] bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl text-detail-container-on">
        <p className="text-[20px]">Resistances</p>
        <div className="grid grid-cols-5 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-6 2xl:grid-cols-7 gap-5 mt-[10px]">
          {pokemon.resistances.map((t) => (
            <div
              className="col-span-1 flex flex-col items-center justify-center"
              key={t}
            >
              <img
                src={`/images/icons/types/${t.replace("!", "")}.png`}
                width={44}
                height={44}
              />
              <p className="text-center w-[100px]">{t.replace("!", " (¼x)")}</p>
            </div>
          ))}
        </div>
      </div>
      {pokemon.immunities.length > 0 && (
        <div className="flex flex-col items-start w-full py-[8px] px-[16px] bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl text-detail-container-on">
          <p className="text-[20px]">Immunities</p>
          <div className="grid grid-cols-5 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-6 2xl:grid-cols-7 gap-5 mt-[10px]">
            {pokemon.immunities.map((t) => (
              <div
                className="col-span-1 flex flex-col items-center justify-center"
                key={t}
              >
                <img
                  src={`/images/icons/types/${t.replace("!", "")}.png`}
                  width={44}
                  height={44}
                />
                <p className="text-center w-[100px]">{t.replace("!", "")}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="flex flex-col gap-2 items-center p-[8px] bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl text-detail-container-on w-full">
        <p className="text-[20px]">Locations</p>
        <p>Coming Soon!</p>
      </div>
      <div className="grid grid-cols-2 gap-2 w-full">
        <div className="flex flex-col py-[8px] text-detail-container-on items-center bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl">
          <p className="text-[20px]">Experience</p>
          <div className="flex flex-col justify-center items-center mt-[4px]">
            <p>{pokemon.exp_group} Group</p>
            <p>{pokemon.exp_yield} Exp. Yield</p>
          </div>
        </div>
        <div className="flex flex-col items-center p-[8px] bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl text-detail-container-on">
          <p className="text-[20px]">Catch Rate</p>
          <p>{pokemon.catch_rate}</p>
          <p>({pokemon.catch_rate_percentage}%)</p>
        </div>
      </div>
      {!["RB", "Ye", "Co", "XD", "LGPE", "LA"].includes(pairId) && (
        <div className="flex flex-col gap-2 items-center justify-center p-[8px] bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl text-detail-container-on w-full">
          <p className="text-[20px]">Breeding</p>
          <div className="grid grid-cols-3 gap-2 w-full">
            <div className="bg-detail-container-2 rounded-xl p-[8px]">
              <p className="text-[18px] text-center">Egg Groups</p>
              <div className="flex flex-col items-center justify-center">
                {pokemon.egg_groups!.map((e) => (
                  <p key={e}>{e}</p>
                ))}
              </div>
            </div>
            <div className="bg-detail-container-2 rounded-xl p-[8px]">
              <p className="text-[18px] text-center">Gender Ratio</p>
              <div className="flex flex-row justify-around items-center">
                {pokemon.gender_ratio!.male > 0 && (
                  <div className="flex flex-col justify-center items-center text-center">
                    <p className="text-[24px]">♂️</p>
                    <p>{pokemon.gender_ratio!.male}% Male</p>
                  </div>
                )}
                {pokemon.gender_ratio!.female > 0 && (
                  <div className="flex flex-col justify-center items-center text-center">
                    <p className="text-[24px]">♀️</p>
                    <p>{pokemon.gender_ratio!.female}% Female</p>
                  </div>
                )}
                {pokemon.gender_ratio!.male == 0 &&
                  pokemon.gender_ratio!.female == 0 && (
                    <p>This Pokémon is genderless.</p>
                  )}
              </div>
            </div>
            <div className="bg-detail-container-2 rounded-xl p-[8px]">
              <p className="text-[18px] text-center">Egg Cycles</p>
              <div className="flex flex-col items-center justify-center">
                <p>{pokemon.egg_cycles} Cycles</p>
                <p>({pokemon.egg_cycle_steps} Steps)</p>
              </div>
            </div>
          </div>
        </div>
      )}
      {!["RB", "Ye", "GS", "Cr"].includes(pairId) && (
        <div className="flex flex-col gap-2 items-center p-[8px] bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl text-detail-container-on w-full">
          <p className="text-[20px]">EV Yield</p>
          {pokemon.ev_yield.map((ev, index) => (
            <p key={ev}>
              {ev}
              {index < pokemon.ev_yield.length - 1 && ", "}
            </p>
          ))}
        </div>
      )}
      {!["RB", "Ye", "GS", "Cr", "RS", "Em", "FRLG", "Co", "XD"].includes(
        pairId
      ) && (
        <div className="grid grid-cols-2 gap-2 w-full">
          <div className="flex flex-col py-[8px] text-detail-container-on items-center bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl">
            <p className="text-[20px]">Shape</p>
            <div className="flex flex-col justify-center items-center mt-[4px]">
              <img
                src={`/images/icons/shapes/${pokemon.shape}.png`}
                className="drop-shadow-white drop-shadow-xs"
                width={32}
                height={32}
              />
              <p>{pokemon.shape!.replace("-", " ")}</p>
            </div>
          </div>
          <div className="flex flex-col items-center p-[8px] bg-detail-container-1 rounded-xl inset-shadow-black shadow-xl text-detail-container-on">
            <p className="text-[20px]">Pokédex Color</p>
            <div
              className={`border-1 border-white h-[36px] w-[36px] rounded-xl`}
              style={{
                backgroundColor: colorValues[pokemon.color as keyof object],
              }}
            />
            <p>{pokemon.color}</p>
          </div>
        </div>
      )}
    </div>
  );
}

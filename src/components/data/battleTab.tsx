import { Moveset, Pokemon, LevelUpMove, SpecialMove } from "@/utils/types";
import { StatGraph } from "./statgraph";
import Link from "next/link";
import React, { useState } from "react";
import Moves from "../../data/all/moves.json";

type Tab = {
  id: string;
  name: string;
  icon: string;
  moves: Array<string | LevelUpMove | SpecialMove>;
};

export function BattleTab({
  pokemon,
  moveset,
  pairId,
}: {
  pokemon: Pokemon;
  moveset: Moveset;
  pairId: string;
}) {
  const labels = [
    `HP: ${pokemon.stats.hp}`,
    `Atk: ${pokemon.stats.attack}`,
    `Def: ${pokemon.stats.defense}`,
    `Spd: ${pokemon.stats.speed}`,
  ];
  const stats = [
    pokemon.stats.hp,
    pokemon.stats.attack,
    pokemon.stats.defense,
    pokemon.stats.speed,
  ];
  if (["RB", "Ye"].includes(pairId)) {
    stats.push(pokemon.stats.special!);
    labels.push(`Spc: ${pokemon.stats.special!}`);
  } else {
    stats.push(pokemon.stats.sp_defense!);
    stats.push(pokemon.stats.sp_attack!);
    labels.push(`Sp.D: ${pokemon.stats.sp_defense!}`);
    labels.push(`Sp.A: ${pokemon.stats.sp_attack!}`);
  }

  const [selectedTab, setTab] = useState("level_up");

  const tabs: Tab[] = [
    {
      id: "level_up",
      name: "Level Up",
      icon: "stat_2",
      moves: moveset.level_up,
    },
  ];

  if (!["LA"].includes(pairId)) {
    tabs.push({
      id: "tm",
      name: "TM",
      icon: "album",
      moves: moveset.tm,
    });
  }

  if (!["RB", "Ye", "LGPE", "LA"].includes(pairId)) {
    tabs.push({
      id: "egg",
      name: "Egg",
      icon: "egg",
      moves: moveset.egg!,
    });
  }

  if (!["RB", "Ye", "GS", "RS", "Co", "ScVi"].includes(pairId)) {
    tabs.push({
      id: "tutor",
      name: "Tutor",
      icon: "school",
      moves: moveset.tutor!,
    });
  }

  if (["SM", "USUM"].includes(pairId)) {
    tabs.push({
      id: "z-moves",
      name: "Z-Moves",
      icon: "stat_3",
      moves: moveset.z_moves!,
    });
  }

  return (
    <div className="bg-detail-container-base min-h-[90vh] w-[100vw] px-[8px] py-[32px] flex flex-col items-center gap-2">
      <div className="flex flex-col justify-center items-center p-[8px] bg-detail-container-1 rounded-xl text-detail-container-on w-full">
        <p className="mb-[10px] text-[20px]">Base Stats</p>
        {StatGraph(labels, stats)}
        <p className="mt-[10px] text-[20px]">
          Total: {stats.reduce((a, b) => a + b)}
        </p>
      </div>
      {pokemon.abilities && pokemon.abilities.length > 0 && (
        <div className="flex flex-col gap-2 items-center p-[8px] bg-detail-container-1 rounded-xl text-detail-container-on w-full">
          <p className="text-[20px]">Abilities</p>
          <div className="flex flex-row justify-center gap-2 w-full">
            {pokemon.abilities
              .filter((a) => !a.hidden)
              .map((a) => (
                <Link
                  href=""
                  className="px-[8px] w-1/2 text-center py-[4px] bg-detail-button rounded-xl"
                  key={a.id}
                >
                  {a.name}
                </Link>
              ))}
          </div>
          {pokemon.abilities.find((a) => a.hidden) && (
            <>
              <div className="border-1 border-white my-[3px] w-full" />
              Hidden Ability
              <div className="flex flex-row justify-center w-full">
                <Link
                  href=""
                  className="px-[8px] w-1/2 text-center py-[4px] bg-detail-button rounded-xl"
                >
                  {pokemon.abilities.find((a) => a.hidden)!.name}
                </Link>
              </div>
            </>
          )}
        </div>
      )}
      <div className="flex flex-col justify-center items-center p-[8px] bg-detail-container-1 rounded-xl text-detail-container-on w-full">
        <p className="text-[20px]">Moves</p>
        <div className="flex flex-row justify-around gap-2 w-full mt-[20px] border-b-detail-tab-line border-b-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`w-1/3 rounded-t-xl ${
                selectedTab === tab.id
                  ? "bg-detail-container-3"
                  : "bg-detail-container-base"
              }`}
              onClick={() => setTab(tab.id)}
            >
              {tab.name}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2 w-full mt-[10px]">
          {tabs.find((t) => t.id === selectedTab) &&
          tabs.find((t) => t.id === selectedTab)!.moves.length > 0 ? (
            <>
              {tabs
                .find((t) => t.id === selectedTab)
                ?.moves.map((m) => {
                  const name =
                    selectedTab === "level_up"
                      ? m["move_name" as keyof object]
                      : m;
                  const move = Moves.find((move) => move.name == name);
                  if (move) {
                    return (
                      <Link
                        key={move.id}
                        href=""
                        className="bg-detail-container-3 w-full h-[80px] p-[8px] rounded-xl flex flex-row items-center gap-3"
                      >
                        <div className="relative">
                          <div
                            className={`absolute mt-[-40px] ${
                              selectedTab === "level_up"
                                ? "ml-[47vw]"
                                : "ml-[40vw]"
                            }`}
                          >
                            <span
                              className="material-symbols-outlined text-detail-container-detail font-bold"
                              style={{ fontSize: 80 }}
                            >
                              {tabs.find((t) => t.id === selectedTab)?.icon}
                            </span>
                          </div>
                        </div>
                        <div
                          className={`relative z-10 flex flex-row gap-2 ${
                            selectedTab === "level_up" ? "w-[40%]" : "w-[50%]"
                          } items-center`}
                        >
                          <img
                            src={`/images/icons/types/${move.type}.png`}
                            className="w-[36px] h-[36px]"
                          />
                          <p>{move.name}</p>
                        </div>
                        {m["level" as keyof object] && (
                          <div className="flex flex-col w-[15%] relative z-10">
                            <p className="">
                              Lvl. {m["level" as keyof object]}
                            </p>
                            {m["mastery" as keyof object] && (
                              <p className="">
                                (Mastery Lvl. {m["mastery" as keyof object]})
                              </p>
                            )}
                          </div>
                        )}
                        <div
                          className={`relative z-10 flex flex-col text-left text-[14px] w-[30%]`}
                        >
                          <p>Power: {move.power}</p>
                          <p>Accuracy: {move.accuracy}</p>
                          <p>PP: {move.pp}</p>
                        </div>
                        <div
                          className={`relative z-10 flex justify-end ${
                            selectedTab === "level_up" ? "w-[15%]" : "w-[25%]"
                          }`}
                        >
                          <img
                            src={`/images/icons/moves/${move.category}.png`}
                            className="w-[36px] h-[36px]"
                          />
                        </div>
                      </Link>
                    );
                  }
                })}
            </>
          ) : (
            <div className="text-center w-full">No moves found.</div>
          )}
        </div>
      </div>
    </div>
  );
}

import { ListPokemon, Move } from "./types";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback } from "react";

export function FixOldPokemonListTypes(
  listPokemon: ListPokemon[],
  pair_id: string
) {
  // Define the actual override sets ONCE
  const overridesByGroupName: Record<string, Record<string, string[]>> = {
    RB_Ye: {
      Magnemite: ["Electric"],
      Magneton: ["Electric"],
    },
    PreFairy: {
      Clefairy: ["Normal"],
      Clefable: ["Normal"],
      Jigglypuff: ["Normal"],
      Wigglytuff: ["Normal"],
      "Mr. Mime": ["Psychic"],
      Cleffa: ["Normal"],
      Igglybuff: ["Normal"],
      Togepi: ["Normal"],
      Togetic: ["Normal", "Flying"],
      Marill: ["Water"],
      Azumarill: ["Water"],
      Snubbull: ["Normal"],
      Granbull: ["Normal"],
      Ralts: ["Psychic"],
      Kirlia: ["Psychic"],
      Gardevoir: ["Psychic"],
      Azurill: ["Normal"],
      Mawile: ["Steel"],
      "Mime Jr.": ["Psychic"],
      Togekiss: ["Normal", "Flying"],
      Cottonee: ["Grass"],
      Whimsicott: ["Grass"],
    },
  };

  // Define which pair_ids get which override sets
  const overrideGroups: Record<string, (keyof typeof overridesByGroupName)[]> =
    {
      RB: ["RB_Ye", "PreFairy"],
      Ye: ["RB_Ye", "PreFairy"],
      GS: ["PreFairy"],
      Cr: ["PreFairy"],
      RS: ["PreFairy"],
      Em: ["PreFairy"],
      FRLG: ["PreFairy"],
      Co: ["PreFairy"],
      XD: ["PreFairy"],
      DP: ["PreFairy"],
      Pl: ["PreFairy"],
      HGSS: ["PreFairy"],
      BW: ["PreFairy"],
      B2W2: ["PreFairy"],
    };

  // Combine all the relevant overrides for the given pair_id
  const combinedOverrides: Record<string, string[]> = {};
  (overrideGroups[pair_id] ?? []).forEach((groupName) => {
    Object.assign(combinedOverrides, overridesByGroupName[groupName]);
  });

  // Apply overrides safely
  listPokemon.forEach((p) => {
    if (combinedOverrides[p.name]) {
      p.types = combinedOverrides[p.name];
    }
  });

  return listPokemon;
}

export function FixOldListMoveTypes(moves: Move[], pair_id: string) {
  if (pair_id === "RB" || pair_id === "Ye") {
    moves.find((p) => p.name === "Bite")!.type = "Normal";
  } else if (
    [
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
    ].includes(pair_id)
  ) {
    moves.find((p) => p.name === "Charm")!.type = "Normal";
    moves.find((p) => p.name === "Moonlight")!.type = "Normal";
    moves.find((p) => p.name === "Sweet Kiss")!.type = "Normal";
  }

  return moves;
}

export function FixOldListMoveCategories(moves: Move[], pair_id: string) {
  if (
    ["RB", "Ye", "GS", "Cr", "RS", "Em", "FRLG", "Co", "XD"].includes(pair_id)
  ) {
    moves.forEach((move) => {
      if (
        [
          "Fire",
          "Water",
          "Electric",
          "Grass",
          "Ice",
          "Psychic",
          "Dragon",
          "Dark",
        ].includes(move.type)
      ) {
        if (move.category != "Status") {
          move.category == "Special";
        }
      } else {
        if (move.category != "Status") {
          move.category == "Physical";
        }
      }
    });
  }

  return moves;
}

export default function useQueryState(defaults: {
  filters?: string[];
  sort?: string;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const filters =
    searchParams.get("filters")?.split(",").filter(Boolean) ||
    defaults.filters ||
    [];

  const sort = searchParams.get("sort") || defaults.sort || "national_id";

  const setParam = useCallback(
    (key: string, value: string | string[]) => {
      const params = new URLSearchParams(searchParams.toString());
      if (Array.isArray(value)) {
        if (value.length) {
          params.set(key, value.join(","));
        } else {
          params.delete(key);
        }
      } else {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      }
      router.replace(`${pathname}?${params.toString()}`);
    },
    [searchParams, pathname, router]
  );

  return {
    filters,
    setFilters: (vals: string[]) => setParam("filters", vals),
    sort,
    setSort: (v: string) => setParam("sort", v),
  };
}

export const colorValues = {
  Red: "#f54c4c",
  Blue: "#8098fd",
  Yellow: "#faee2d",
  Green: "#5fcb5c",
  Black: "#232323",
  Brown: "#d89948",
  Purple: "#be7fff",
  Gray: "#bcbcbc",
  White: "#ffffff",
  Pink: "#ff9ec7",
};

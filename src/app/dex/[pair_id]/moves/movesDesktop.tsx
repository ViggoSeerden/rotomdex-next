"use client";

import { SetParam } from "@/utils/appUtils";
import {
  FixOldListMoveTypes,
  FixOldListMoveCategories,
} from "@/utils/pokemonUtils";
import { Move } from "@/utils/types";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export function MovesDesktop({
  pairId,
  moves,
}: {
  pairId: string;
  moves: Move[];
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const sort = searchParams.get("sort") || "number";

  const filters = searchParams.get("filters")?.split(",").filter(Boolean) || [];

  function setFilters(values: string[]) {
    SetParam(pathname, searchParams, router, "filters", values);
  }

  const [localValue, setLocalValue] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!localValue) {
        SetParam(pathname, searchParams, router, "filters", []);
      } else {
        const without = filters.filter((f) => !f.startsWith("name:"));
        setFilters([...without, `name:${localValue}`]);
      }
    }, 50);

    return () => clearTimeout(timeout);
  }, [localValue]);

  const filteredMoves = useMemo(() => {
    let newMoves = [...moves];

    // Handle Sorting
    if (sort.includes("number")) {
      newMoves.sort((a, b) => a.id - b.id);
    } else if (sort.includes("name")) {
      newMoves.sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sort.includes("reverse")) {
      newMoves.reverse();
    }

    // Handle Filtering
    if (filters.length > 0) {
      filters.forEach((f) => {
        if (f.startsWith("name:")) {
          const search = f.split(":")[1];
          newMoves = newMoves.filter((p) =>
            p.name.toLowerCase().includes(search.toLowerCase())
          );
        }
        if (f.startsWith("type:")) {
          const type = f.split(":")[1];
          newMoves = newMoves.filter((p) => p.type.includes(type));
        }
        if (f.startsWith("grouping:")) {
          const grouping = f.split(":")[1];
          newMoves = newMoves.filter((p) => p.grouping.includes(grouping));
        }
        if (f.startsWith("generation:")) {
          const gen = f.split(":")[1];
          newMoves = newMoves.filter((p) => p.generation.toString() === gen);
        }
      });
    }
    return FixOldListMoveCategories(
      FixOldListMoveTypes(newMoves, pairId),
      pairId
    );
  }, [moves, sort, filters, pairId]);

  return (
    <div className="grid grid-cols-5 xl:grid-cols-4 h-full overflow-hidden">
      <div className="col-span-2 xl:col-span-1 h-full w-full overflow-hidden">
        <div className="bg-dex-filter min-h-[100vh] overflow-y-hidden text-dex-filter-on pt-[16px] p-[8px] flex flex-col z-20">
          <div className="relative overflow-hidden">
            <span className="absolute z-0 material-symbols-outlined mt-[16px] ml-[16px] text-dex-search-on">
              search
            </span>
            <input
              value={localValue}
              onChange={(e) => setLocalValue(e.target.value)}
              className="h-[56px] bg-dex-search rounded-[100px] w-full px-[48px] text-dex-search-on placeholder:text-dex-search-placeholder"
              placeholder="Search by name..."
            />
          </div>
          <div className="flex flex-row justify-between items-center mt-[16px]">
            <span>Sorting</span>
            <select
              className="h-[56px] border-black border-2 rounded-xl px-[16px]"
              value={sort}
              onChange={(e) =>
                SetParam(pathname, searchParams, router, "sort", e.target.value)
              }
            >
              <option value="number">Index (Asc.)</option>
              <option value="number-reverse">Index (Desc.)</option>
              <option value="name">Name (A-Z)</option>
              <option value="name-reverse">Name (Z-A)</option>
            </select>
          </div>
          <div className="border-b-2 border-b-dex-filter-on my-[20px]" />
          <p className="text-[20px] text-center">Filters</p>
          <div className="flex flex-row justify-between items-center mt-[16px]">
            <span>Type</span>
            <select
              value={
                filters.find((f) => f.startsWith("type:"))?.split(":")[1] || ""
              }
              onChange={(e) => {
                const val = e.target.value;
                if (!val) {
                  setFilters(filters.filter((f) => !f.startsWith("type:")));
                } else {
                  const without = filters.filter((f) => !f.startsWith("type:"));
                  setFilters([...without, `type:${val}`]);
                }
              }}
              className="h-[56px] border-black border-2 rounded-xl px-[16px]"
            >
              <option value="">All</option>
              <option value="Normal">Normal</option>
              <option value="Fighting">Fighting</option>
              <option value="Flying">Flying</option>
              <option value="Fire">Fire</option>
              <option value="Water">Water</option>
              <option value="Grass">Grass</option>
              <option value="Electric">Electric</option>
              <option value="Bug">Bug</option>
              <option value="Poison">Poison</option>
              <option value="Rock">Rock</option>
              <option value="Ground">Ground</option>
              <option value="Ice">Ice</option>
              <option value="Psychic">Psychic</option>
              <option value="Ghost">Ghost</option>
              <option value="Dragon">Dragon</option>
              {!["RB", "Ye"].includes(pairId) && (
                <option value="Dark">Dark</option>
              )}
              {!["RB", "Ye"].includes(pairId) && (
                <option value="Steel">Steel</option>
              )}
              {[
                "all",
                "XY",
                "ORAS",
                "SM",
                "USUM",
                "LGPE",
                "SwSh",
                "BDSP",
                "LA",
                "ScVi",
                "LZ-A",
                "GO",
              ].includes(pairId) && <option value="Fairy">Fairy</option>}
            </select>
          </div>
          <div className="flex flex-row justify-between items-center mt-[16px]">
            <span>Grouping</span>
            <select
              className="h-[56px] border-black border-2 rounded-xl px-[16px]"
              value={
                filters.find((f) => f.startsWith("grouping:"))?.split(":")[1] ||
                ""
              }
              onChange={(e) => {
                const val = e.target.value;
                if (!val) {
                  setFilters(filters.filter((f) => !f.startsWith("grouping:")));
                } else {
                  const without = filters.filter(
                    (f) => !f.startsWith("grouping:")
                  );
                  setFilters([...without, `grouping:${val}`]);
                }
              }}
            >
              <option value="">All</option>
              <option value="First Partner">First Partner</option>
              <option value="Eeveelution">Eeveelution</option>
              <option value="Fossil">Fossil</option>
              <option value="Powerhouse">Powerhouse</option>
              <option value="Legendary">Legendary</option>
              <option value="Mythical">Mythical</option>
              {!["RB", "Ye", "LGPE"].includes(pairId) && (
                <option value="Baby">Baby</option>
              )}
              {["all", "SM", "USUM", "SwSh", "GO"].includes(pairId) && (
                <option value="Ultra Beast">Ultra Beast</option>
              )}
              {["all", "ScVi", "GO"].includes(pairId) && (
                <option value="Convergent Species">Convergent Species</option>
              )}
              {["all", "ScVi"].includes(pairId) && (
                <option value="Paradox">Paradox</option>
              )}
            </select>
          </div>
          {!["RB", "Ye"].includes(pairId) && (
            <div className="flex flex-row justify-between items-center mt-[16px]">
              <span>Generation</span>
              <select
                value={
                  filters
                    .find((f) => f.startsWith("generation:"))
                    ?.split(":")[1] || ""
                }
                onChange={(e) => {
                  const val = e.target.value;
                  if (!val) {
                    setFilters(
                      filters.filter((f) => !f.startsWith("generation:"))
                    );
                  } else {
                    const without = filters.filter(
                      (f) => !f.startsWith("generation:")
                    );
                    setFilters([...without, `generation:${val}`]);
                  }
                }}
                className="h-[56px] border-black border-2 rounded-xl px-[16px]"
              >
                <option value="">All</option>
                <option value="1">1</option>
                {pairId !== "LGPE" && <option value="2">2</option>}
                {!["GS", "Cr", "LGPE"].includes(pairId) && (
                  <option value="3">3</option>
                )}
                {!["GS", "Cr", "RS", "Em", "Co", "XD", "LGPE"].includes(
                  pairId
                ) && <option value="4">4</option>}
                {[
                  "all",
                  "BW",
                  "B2W2",
                  "XY",
                  "ORAS",
                  "SM",
                  "USUM",
                  "SwSh",
                  "LA",
                  "ScVi",
                  "LZ-A",
                ].includes(pairId) && <option value="5">5</option>}
                {[
                  "all",
                  "XY",
                  "ORAS",
                  "SM",
                  "USUM",
                  "SwSh",
                  "LA",
                  "ScVi",
                  "LZ-A",
                ].includes(pairId) && <option value="6">6</option>}
                {[
                  "all",
                  "SM",
                  "USUM",
                  "LGPE",
                  "SwSh",
                  "LA",
                  "ScVi",
                  "LZ-A",
                ].includes(pairId) && <option value="7">7</option>}
                {["all", "SwSh", "LA", "ScVi", "LZ-A"].includes(pairId) && (
                  <option value="8">8</option>
                )}
                {["all", "ScVi"].includes(pairId) && (
                  <option value="9">9</option>
                )}
              </select>
            </div>
          )}
        </div>
      </div>
      <div className="col-span-3 overflow-hidden px-[16px] pb-[16px]">
        <p className="text-center text-[24px] my-[10px]">
          {filteredMoves.length} Results
        </p>
        <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-2 pb-[16px] overflow-y-scroll overflow-x-hidden max-h-[92vh]">
          {filteredMoves.map((move) => (
            <Link
              key={move.id}
              href=""
              className="col-span-1 bg-detail-container-3 w-full h-[80px] p-[8px] rounded-xl flex flex-row items-center gap-3 text-dex-card-on"
            >
              <div
                className={`relative z-10 flex flex-row gap-2 w-[50%] items-center`}
              >
                <img
                  src={`/images/icons/types/${move.type}.png`}
                  className="w-[36px] h-[36px]"
                />
                <p>{move.name}</p>
              </div>
              <div
                className={`relative z-10 flex flex-col text-left text-[14px] w-[30%]`}
              >
                <p>Power: {move.power}</p>
                <p>Accuracy: {move.accuracy}</p>
                <p>PP: {move.pp}</p>
              </div>
              <div className={`relative z-10 flex justify-end w-[25%]`}>
                {move.category !== "--" ? (
                  <img
                    src={`/images/icons/moves/${move.category}.png`}
                    className="w-[36px] h-[36px]"
                  />
                ) : (
                  <></>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

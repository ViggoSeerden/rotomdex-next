"use client";

import MenuMobile from "@/components/navigation/menuMobile";
import { useEffect, useState, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  FixOldListMoveCategories,
  FixOldListMoveTypes,
} from "@/utils/pokemonUtils";
import { ScrollToTopBtn } from "@/components/navigation/scrollToTopBtn";
import { Move } from "@/utils/types";
import Link from "next/link";
import { SetParam } from "@/utils/appUtils";

export function MovesMobile({
  pairId,
  moves,
}: {
  pairId: string;
  moves: Move[];
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const layout = searchParams.get("layout") || "grid";
  const sort = searchParams.get("sort") || "number";
  const dex = searchParams.get("dex") || "National";

  const filters = searchParams.get("filters")?.split(",").filter(Boolean) || [];

  function setFilters(values: string[]) {
    SetParam(pathname, searchParams, router, "filters", values);
  }

  const [filterMenuOpen, setFilterMenuOpen] = useState(false);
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
  }, [moves, sort, dex, filters, pairId]);

  return (
    <>
      <div
        className={`px-[8px] pt-[10px] z-0 overflow-x-hidden overflow-y-hidden`}
      >
        <div className="overflow-y-hidden">
          <span className="absolute z-0 material-symbols-outlined mt-[16px] ml-[16px] text-dex-search-on">
            search
          </span>
          <input
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            className="h-[56px] bg-dex-search rounded-[100px] w-full px-[48px] text-dex-search-on placeholder:text-dex-search-placeholder"
            placeholder="Search by name..."
          />
          <span
            className="absolute material-symbols-outlined mt-[16px] ml-[-44px] text-dex-search-on cursor-pointer"
            onClick={() => setFilterMenuOpen(true)}
          >
            filter_alt
          </span>
        </div>
        <p className="text-center text-[20px] my-[10px] text-dex-background-on">
          {filteredMoves.length} Results
        </p>
        <div
          style={{ height: filterMenuOpen ? "35vh" : "92vh" }}
          className="flex flex-col gap-2 mb-[1vh] overflow-x-hidden overflow-y-scroll pb-[16px]"
        >
          {filteredMoves.map((move) => (
            <Link
              key={move.id}
              href=""
              className="bg-detail-container-3 w-full h-[80px] p-[8px] rounded-xl flex flex-row items-center gap-3 text-dex-card-on"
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
                <img
                  src={`/images/icons/moves/${move.category}.png`}
                  className="w-[36px] h-[36px]"
                />
              </div>
            </Link>
          ))}
          {ScrollToTopBtn()}
        </div>
      </div>

      {filterMenuOpen && (
        <>
          <div
            className="fixed h-[100vh] w-[100vw] top-0 bg-black opacity-50 z-20 overflow-hidden"
            onClick={() => setFilterMenuOpen(false)}
          />
          <div className="fixed h-[70vh] w-full bottom-0 bg-dex-filter text-dex-filter-on rounded-t-2xl p-[16px] flex flex-col z-20 overflow-hidden">
            <div className="flex flex-row justify-between items-center mt-[16px]">
              <span>Sorting</span>
              <select
                value={sort}
                onChange={(e) =>
                  SetParam(
                    pathname,
                    searchParams,
                    router,
                    "sort",
                    e.target.value
                  )
                }
                className="h-[56px] border-black border-2 rounded-xl px-[16px]"
              >
                <option value="id">Index (Ascending)</option>
                <option value="id-reverse">Index (Descending)</option>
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
                  filters.find((f) => f.startsWith("type:"))?.split(":")[1] ||
                  ""
                }
                onChange={(e) => {
                  const val = e.target.value;
                  if (!val) {
                    setFilters(filters.filter((f) => !f.startsWith("type:")));
                  } else {
                    const without = filters.filter(
                      (f) => !f.startsWith("type:")
                    );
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
                <option value="Dark">Dark</option>
                <option value="Steel">Steel</option>
                <option value="Fairy">Fairy</option>
              </select>
            </div>
            <div className="flex flex-row justify-between items-center mt-[16px]">
              <span>Category</span>
              <select
                value={
                  filters
                    .find((f) => f.startsWith("category:"))
                    ?.split(":")[1] || ""
                }
                onChange={(e) => {
                  const val = e.target.value;
                  if (!val) {
                    setFilters(
                      filters.filter((f) => !f.startsWith("category:"))
                    );
                  } else {
                    const without = filters.filter(
                      (f) => !f.startsWith("category:")
                    );
                    setFilters([...without, `category:${val}`]);
                  }
                }}
                className="h-[56px] border-black border-2 rounded-xl px-[16px]"
              >
                <option value="">All</option>
                <option value="Physical">Physical</option>
                <option value="Special">Special</option>
                <option value="Status">Status</option>
              </select>
            </div>
            <div className="flex flex-row justify-between items-center mt-[16px]">
              <span>Grouping</span>
              <select
                value={
                  filters
                    .find((f) => f.startsWith("grouping:"))
                    ?.split(":")[1] || ""
                }
                onChange={(e) => {
                  const val = e.target.value;
                  if (!val) {
                    setFilters(
                      filters.filter((f) => !f.startsWith("grouping:"))
                    );
                  } else {
                    const without = filters.filter(
                      (f) => !f.startsWith("grouping:")
                    );
                    setFilters([...without, `grouping:${val}`]);
                  }
                }}
                className="h-[56px] border-black border-2 rounded-xl px-[16px]"
              >
                <option value="">All</option>
                <option value="Normal">Normal</option>
                <option value="Shadow">Shadow</option>
                <option value="Z-Move">Z-Moves</option>
                <option value="Max">Max Moves</option>
                <option value="Partner">Partner</option>
              </select>
            </div>
            {["Coming Soon!"].includes(pairId) && (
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
                  <option value="All">All</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7">7</option>
                  <option value="8">8</option>
                  <option value="9">9</option>
                </select>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}

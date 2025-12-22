"use client";

import { Box } from "@/components/layout/box";
import { Grid } from "@/components/layout/grid";
import { List } from "@/components/layout/list";
import { ScrollToTopBtn } from "@/components/navigation/scrollToTopBtn";
import { SetParam } from "@/utils/appUtils";
import { FixOldPokemonListTypes } from "@/utils/pokemonUtils";
import { ListPokemon } from "@/utils/types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export function PokedexMobile({
  pairId,
  pokemon,
  dexes,
}: {
  pairId: string;
  pokemon: ListPokemon[];
  dexes: string[];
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

  const filteredPokemon = useMemo(() => {
    let newPokemon = [...pokemon];

    // Handle Sorting
    if (sort.includes("number")) {
      if (dex === "National") {
        newPokemon.sort((a, b) => a.national_id - b.national_id);
      } else {
        newPokemon = newPokemon.filter((p) =>
          p.dexes.some((d) => d.name.includes(dex))
        );
        newPokemon.sort(
          (a, b) =>
            a.dexes.find((d) => d.name.includes(dex))!.id -
            b.dexes.find((d) => d.name.includes(dex))!.id
        );
      }
    } else if (sort.includes("name")) {
      newPokemon.sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sort.includes("reverse")) {
      newPokemon.reverse();
    }

    // Handle Filtering
    if (filters.length > 0) {
      filters.forEach((f) => {
        if (f.startsWith("name:")) {
          const search = f.split(":")[1];
          newPokemon = newPokemon.filter(
            (p) =>
              p.name.toLowerCase().includes(search.toLowerCase()) ||
              p.national_id.toString().includes(search)
          );
        }
        if (f.startsWith("type:")) {
          const type = f.split(":")[1];
          newPokemon = newPokemon.filter((p) => p.types.includes(type));
        }
        if (f.startsWith("grouping:")) {
          const grouping = f.split(":")[1];
          newPokemon = newPokemon.filter((p) => p.grouping.includes(grouping));
        }
        if (f.startsWith("form_type:")) {
          const formType = f.split(":")[1];
          switch (formType) {
            case "Regional":
              newPokemon = newPokemon.filter((p) =>
                ["Alolan", "Galarian", "Hisuian", "Paldean"].includes(
                  p.form_type
                )
              );
              break;
            case "Alternate":
              newPokemon = newPokemon.filter(
                (p) =>
                  ![
                    "Normal",
                    "Alolan",
                    "Galarian",
                    "Hisuian",
                    "Paldean",
                    "Mega",
                    "Mega X",
                    "Mega Y",
                    "Mega Z",
                    "Mega Eternal Flower",
                    "Mega Complete Forme",
                    "Gigantamax",
                  ].includes(p.form_type)
              );
              break;
            case "Not Normal":
              newPokemon = newPokemon.filter((p) => p.form_type !== "Normal");
              break;
            default:
              newPokemon = newPokemon.filter((p) =>
                p.form_type.includes(formType)
              );
              break;
          }
        }
        if (f.startsWith("generation:")) {
          const gen = f.split(":")[1];
          newPokemon = newPokemon.filter(
            (p) => p.generation.toString() === gen
          );
        }
      });
    }
    return FixOldPokemonListTypes(newPokemon, pairId);
  }, [pokemon, sort, dex, filters, pairId]);

  return (
    <>
      <div className={`px-[8px] pt-[10px] z-0 overflow-hidden`}>
        <div className="overflow-hidden">
          <span className="absolute z-0 material-symbols-outlined mt-[16px] ml-[16px] text-dex-search-on">
            search
          </span>
          <input
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            className="h-[56px] bg-dex-search rounded-[100px] w-full px-[48px] text-dex-search-on placeholder:text-dex-search-placeholder"
            placeholder="Search by name or number..."
          />
          <span
            className="absolute material-symbols-outlined mt-[16px] ml-[-44px] text-dex-search-on cursor-pointer"
            onClick={() => setFilterMenuOpen(true)}
          >
            filter_alt
          </span>
        </div>
        <p className="text-center text-[20px] my-[10px] text-dex-background-on">
          {filteredPokemon.length} Results
        </p>
        <div>
          {layout === "list" ? (
            <List pokemon={filteredPokemon} pairId={pairId} dex={dex} />
          ) : layout === "box" ? (
            <Box pokemon={filteredPokemon} pairId={pairId} dex={dex} />
          ) : (
            <Grid pokemon={filteredPokemon} pairId={pairId} dex={dex} />
          )}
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
              <span>Layout</span>
              <select
                className="h-[56px] border-black border-2 rounded-xl px-[16px]"
                value={layout}
                onChange={(e) =>
                  SetParam(
                    pathname,
                    searchParams,
                    router,
                    "layout",
                    e.target.value
                  )
                }
              >
                <option value="list">List</option>
                <option value="grid">Grid</option>
                <option value="box">Box</option>
              </select>
            </div>

            {dexes.length > 1 && (
              <div className="flex flex-row justify-between items-center mt-[16px]">
                <span>Dex</span>
                <select
                  className="h-[56px] border-black border-2 rounded-xl px-[16px]"
                  value={dex}
                  onChange={(e) =>
                    SetParam(
                      pathname,
                      searchParams,
                      router,
                      "dex",
                      e.target.value
                    )
                  }
                >
                  <option value={"National"}>National</option>
                  {dexes
                    .filter((d) => d !== "National")
                    .map((d) => (
                      <option key={d} value={d}>
                        {d.split(" (")[0]}
                      </option>
                    ))}
                </select>
              </div>
            )}

            <div className="flex flex-row justify-between items-center mt-[16px]">
              <span>Sorting</span>
              <select
                className="h-[56px] border-black border-2 rounded-xl px-[16px]"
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
              >
                <option value="number">Number (Asc.)</option>
                <option value="number-reverse">Number (Desc.)</option>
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
                  "LZA",
                  "GO",
                ].includes(pairId) && <option value="Fairy">Fairy</option>}
              </select>
            </div>
            <div className="flex flex-row justify-between items-center mt-[16px]">
              <span>Grouping</span>
              <select
                className="h-[56px] border-black border-2 rounded-xl px-[16px]"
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
            {!["RB", "Ye", "GS", "Cr"].includes(pairId) && (
              <div className="flex flex-row justify-between items-center mt-[16px]">
                <span>Form</span>
                <select
                  className="h-[56px] border-black border-2 rounded-xl px-[16px]"
                  value={
                    filters
                      .find((f) => f.startsWith("form_type:"))
                      ?.split(":")[1] || ""
                  }
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!val) {
                      setFilters(
                        filters.filter((f) => !f.startsWith("form_type:"))
                      );
                    } else {
                      const without = filters.filter(
                        (f) => !f.startsWith("form_type:")
                      );
                      setFilters([...without, `form_type:${val}`]);
                    }
                  }}
                >
                  <option value="">All</option>
                  <option value="Normal">Normal</option>
                  <option value="Not Normal">Not Normal</option>
                  {[
                    "all",
                    "SM",
                    "USUM",
                    "LGPE",
                    "SwSh",
                    "LA",
                    "ScVi",
                    "GO",
                  ].includes(pairId) && (
                    <option value="Regional">Regional</option>
                  )}
                  {[
                    "all",
                    "XY",
                    "ORAS",
                    "SM",
                    "USUM",
                    "LGPE",
                    "LZA",
                    "GO",
                  ].includes(pairId) && <option value="Mega">Mega</option>}
                  {["all", "SwSh", "GO"].includes(pairId) && (
                    <option value="Gigantamax">Gigantamax</option>
                  )}
                  {!["LGPE"].includes(pairId) && (
                    <option value="Alternate">Alternate</option>
                  )}
                </select>
              </div>
            )}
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
                    "LZA",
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
                    "LZA",
                  ].includes(pairId) && <option value="6">6</option>}
                  {[
                    "all",
                    "SM",
                    "USUM",
                    "LGPE",
                    "SwSh",
                    "LA",
                    "ScVi",
                    "LZA",
                  ].includes(pairId) && <option value="7">7</option>}
                  {["all", "SwSh", "LA", "ScVi", "LZA"].includes(pairId) && (
                    <option value="8">8</option>
                  )}
                  {["all", "ScVi"].includes(pairId) && (
                    <option value="9">9</option>
                  )}
                </select>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}

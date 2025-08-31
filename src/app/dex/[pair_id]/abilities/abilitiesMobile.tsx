"use client";

import { useEffect, useState, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ScrollToTopBtn } from "@/components/navigation/scrollToTopBtn";
import { Ability } from "@/utils/types";
import Link from "next/link";
import { SetParam } from "@/utils/appUtils";

export function AbilitiesMobile({
  pairId,
  abilities,
}: {
  pairId: string;
  abilities: Ability[];
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const sort = searchParams.get("sort") || "name";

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

  const filteredAbilities = useMemo(() => {
    let newAbilities = [...abilities];

    // Handle Sorting
    if (sort.includes("number")) {
      newAbilities.sort((a, b) => a.id - b.id);
    } else if (sort.includes("name")) {
      newAbilities.sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sort.includes("reverse")) {
      newAbilities.reverse();
    }

    // Handle Filtering
    if (filters.length > 0) {
      filters.forEach((f) => {
        if (f.startsWith("name:")) {
          const search = f.split(":")[1];
          newAbilities = newAbilities.filter((p) =>
            p.name.toLowerCase().includes(search.toLowerCase())
          );
        }
        if (f.startsWith("generation:")) {
          const gen = f.split(":")[1];
          newAbilities = newAbilities.filter(
            (p) => p.generation.toString() === gen
          );
        }
      });
    }
    return newAbilities;
  }, [abilities, sort, filters, pairId]);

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
            value={
              filters.find((f) => f.startsWith("name:"))?.split(":")[1] || ""
            }
            onChange={(e) => {
              const val = e.target.value;
              if (!val) {
                setFilters(filters.filter((f) => !f.startsWith("name:")));
              } else {
                const without = filters.filter((f) => !f.startsWith("name:"));
                setFilters([...without, `name:${val}`]);
              }
            }}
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
          {filteredAbilities.length} Results
        </p>
        <div
          style={{ height: filterMenuOpen ? "35vh" : "92vh" }}
          className="flex flex-col gap-2 pb-[16px] overflow-x-hidden overflow-y-scroll"
        >
          {filteredAbilities.map((ability) => (
            <Link
              key={ability.name}
              href=""
              className="bg-detail-container-3 w-full p-[8px] rounded-xl flex flex-col text-left text-dex-card-on"
            >
              <p className="text-[20px] text-left">{ability.name}</p>
              <p>
                {ability.description.length > 0
                  ? ability.description
                  : ability.effect}
              </p>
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
        </>
      )}
    </>
  );
}

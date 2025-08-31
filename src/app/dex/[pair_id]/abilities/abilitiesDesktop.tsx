"use client";

import { SetParam } from "@/utils/appUtils";
import { Ability } from "@/utils/types";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export function AbilitiesDesktop({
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
                <option value="2">2</option>
                {!["GS", "Cr"].includes(pairId) && <option value="3">3</option>}
                {!["GS", "Cr", "RS", "Em", "Co", "XD"].includes(pairId) && (
                  <option value="4">4</option>
                )}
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
                ].includes(pairId) && <option value="6">6</option>}
                {["all", "SM", "USUM", "SwSh", "LA", "ScVi"].includes(
                  pairId
                ) && <option value="7">7</option>}
                {["all", "SwSh", "LA", "ScVi"].includes(pairId) && (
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
          {filteredAbilities.length} Results
        </p>
        <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-2 pb-[16px] overflow-y-scroll overflow-x-hidden max-h-[92vh]">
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
        </div>
      </div>
    </div>
  );
}

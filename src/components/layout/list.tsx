import { ListPokemon } from "@/utils/types";
import Link from "next/link";

export function List({
  pokemon,
  pairId,
  dex,
}: {
  pokemon: ListPokemon[];
  pairId: string;
  dex: string;
}) {
  return (
    <div className="grid grid-cols-1 justify-center gap-2 py-[16px] overflow-y-scroll overflow-x-hidden h-[81vh] md:h-[91vh]">
      {pokemon.map((p) => (
        <Link
          className="relative h-[70px] flex flex-row bg-dex-card text-dex-card-on p-[8px] rounded-xl shadow-md shadow-gray-500 justify-between cursor-pointer"
          key={p.id}
          href={`/dex/${
            pairId === "all"
              ? p.available_in[p.available_in.length - 1]
              : pairId
          }/pokemon/${p.id}`}
        >
          <div className="flex flex-row relative z-10">
            <img src={`/images/pokemon/art/${p.id}.png`} loading="lazy" />
            <div className="ml-[8px] text-[18px]">
              {p.name}
              <div className="flex flex-row gap-2 mt-[0.5vh]">
                {p.types.map((t, index) => (
                  <span
                    key={`type-${index}-${p.id}`}
                    className="flex flex-row gap-1 mr-[5px] items-center"
                  >
                    <img
                      src={`/images/icons/types/${t}.png`}
                      width={24}
                      height={24}
                      key={`type-${index}-${p.id}`}
                      loading="lazy"
                    />
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute z-0 right-0 text-[50px] text-right text-dex-card-detail font-bold mt-[-10px] mr-[24px]">
            {dex === "National"
              ? p.national_id
              : p.dexes.find((d) => d.name === dex)?.id}
            {p.form_type !== "Normal" && "*"}
          </div>
        </Link>
      ))}
    </div>
  );
}

import { ListPokemon } from "@/utils/types";
import Link from "next/link";

export function Box({
  pokemon,
  pairId,
  dex,
}: {
  pokemon: ListPokemon[];
  pairId: string;
  dex: string;
}) {
  const boxes = [];
  for (let i = 0; i < pokemon.length; i += 30) {
    boxes.push(pokemon.slice(i, i + 30));
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-3 mt-[16px] pb-[32px] overflow-y-scroll overflow-x-hidden h-[81vh] md:h-[91vh]">
      {boxes.map((b, index) => (
        <div
          className="flex flex-col justify-start items-center text-center bg-dex-card-box rounded-xl shadow-md shadow-gray-500 p-[16px] h-min"
          key={`box${index}`}
        >
          <span className="text-white">Box {index + 1}</span>
          <div className="grid grid-cols-6 justify-start items-start gap-5 py-[16px]">
            {b.map((p) => (
              <div key={p.id} className="flex flex-col text-white">
                <Link
                  className="h-[50px] w-[50px] bg-dex-card text-surface-container-on p-[8px] rounded-xl shadow-lg cursor-pointer"
                  href={`/dex/${
                    pairId === "all"
                      ? p.available_in[p.available_in.length - 1]
                      : pairId
                  }/pokemon/${p.id}`}
                >
                  <div className="flex justify-center items-center h-full">
                    <img
                      src={`/images/pokemon/art/${p.id}.png`}
                      loading="lazy"
                    />
                  </div>
                </Link>
                #
                {dex === "National"
                  ? p.national_id
                  : p.dexes.find((d) => d.name === dex)?.id}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

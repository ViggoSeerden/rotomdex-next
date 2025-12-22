import { ListPokemon } from "@/utils/types";
import Link from "next/link";

export function Grid({
  pokemon,
  pairId,
  dex,
}: {
  pokemon: ListPokemon[];
  pairId: string;
  dex: string;
}) {
  return (
    <div className="grid grid-cols-3 lg:grid-cols-5 xl:grid-cols-7 2xl:grid-cols-9 justify-center gap-[5px] pb-[16px] overflow-y-scroll overflow-x-hidden h-[93vh] md:h-[100vh]">
      {pokemon.map((p) => (
        <Link
          className="relative h-[165px] col-span-1 bg-dex-card text-dex-card-on p-[8px] rounded-xl shadow-md shadow-gray-500 justify-center cursor-pointer"
          key={p.id}
          href={`/dex/${
            pairId === "all"
              ? p.available_in[p.available_in.length - 1]
              : pairId
          }/pokemon/${p.id}`}
        >
          <div className="absolute z-0 inset-0 mb-[-20px] mr-[-10px] text-right flex items-end justify-end">
            <p className="text-dex-card-detail text-[40px] font-bold text-right bg-opacity-50 p-4">
              {dex === "National"
                ? p.national_id
                : p.dexes.find((d) => d.name === dex)?.id}
              {p.form_type !== "Normal" && "*"}
            </p>
          </div>
          {p.form_type === "Gigantamax" ? (
            <div className="relative flex flex-row justify-center w-full">
              <div
                className="absolute mt-[10px] z-0"
                style={{ transform: "translate(32.5%)" }}
              >
                <div
                  className="bg-dex-card-detail w-[300px] h-[300px]"
                  style={{
                    maskImage: "url('/images/icons/Gigantamax.png')",
                    maskRepeat: "no-repeat",
                    maskSize: "110px 80px",
                    WebkitMaskImage: "url('/images/icons/Gigantamax.png')",
                    WebkitMaskRepeat: "no-repeat",
                    WebkitMaskSize: "110px 80px",
                  }}
                ></div>
              </div>
            </div>
          ) : p.form_type.includes("Mega") ? (
            <div className="relative flex flex-row justify-center w-full">
              <div
                className="absolute z-0"
                style={{ transform: "translate(32.5%)" }}
              >
                <div
                  className="bg-dex-card-detail w-[300px] h-[300px]"
                  style={{
                    maskImage: "url('/images/icons/Mega.png')",
                    maskRepeat: "no-repeat",
                    maskSize: "100px 100px",
                    WebkitMaskImage: "url('/images/icons/Mega.png')",
                    WebkitMaskRepeat: "no-repeat",
                    WebkitMaskSize: "100px 100px",
                  }}
                ></div>
              </div>
            </div>
          ) : (
            <div className="relative flex flex-row justify-center w-full">
              <div
                className="absolute mt-[10px] z-0"
                style={{ transform: "translate(37.5%)" }}
              >
                <div
                  className="bg-dex-card-detail w-[300px] h-[300px]"
                  style={{
                    maskImage: "url('/images/icons/Pokeball.png')",
                    maskRepeat: "no-repeat",
                    maskSize: "80px 80px",
                    WebkitMaskImage: "url('/images/icons/Pokeball.png')",
                    WebkitMaskRepeat: "no-repeat",
                    WebkitMaskSize: "80px 80px",
                  }}
                ></div>
              </div>
            </div>
          )}

          <div className="flex justify-center">
            <img
              src={`/images/pokemon/art/${p.id}.png`}
              width={90}
              height={90}
              className="z-10"
              loading="lazy"
            />
          </div>
          <div className="mt-[0.5vh] text-[16px] relative z-10">
            {p.name}
            <div className="flex flex-row gap-2 mt-[0.5vh]">
              {p.types.map((t, index) => (
                <img
                  src={`/images/icons/types/${t}.png`}
                  width={24}
                  height={24}
                  key={`type-${index}-${p.id}`}
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

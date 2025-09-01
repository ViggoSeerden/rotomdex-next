import { FamilyMember, ListPokemon } from "@/utils/types";
import Link from "next/link";

export function MapForStage(
  family: FamilyMember[],
  pairId: string,
  pokemonList: ListPokemon[]
) {
  const babyCol: FamilyMember[] = [];
  const zeroCol: FamilyMember[] = [];
  const oneCol: FamilyMember[] = [];
  const twoCol: FamilyMember[] = [];

  family.forEach((member) => {
    switch (member.stage) {
      case -1:
        babyCol.push(member);
        break;
      case 1:
        oneCol.push(member);
        break;
      case 2:
        twoCol.push(member);
        break;
      default:
        zeroCol.push(member);
        break;
    }
  });

  if (oneCol.length > twoCol.length && twoCol.length > 0) {
    for (let i = twoCol.length; i < oneCol.length; i++) {
      twoCol.unshift({
        id: 1 + i,
        stage: 2,
        name: "",
        method: "",
        can_evolve: true,
      });
    }
  }

  if (zeroCol.length > oneCol.length && oneCol.length > 0) {
    for (let i = oneCol.length; i < zeroCol.length; i++) {
      oneCol.unshift({
        id: 100 + i,
        stage: 1,
        name: "",
        method: "",
        can_evolve: true,
      });
    }
  }

  return (
    <>
      {babyCol.length > 0 && (
        <div className="col-span-1 flex flex-col items-center justify-center gap-2">
          {babyCol.map((p) =>
            EvoGridPokemon(p.id, p.method, pairId, pokemonList, false)
          )}
        </div>
      )}

      <div
        className={
          babyCol.length > 0
            ? "col-span-2 flex flex-col items-center justify-center gap-2"
            : "col-span-1 flex flex-col items-center justify-center gap-2"
        }
      >
        {zeroCol.map((p) =>
          EvoGridPokemon(p.id, p.method, pairId, pokemonList, false)
        )}
      </div>
      {oneCol.length > 0 && (
        <div className="col-span-2 flex flex-col items-center justify-center gap-2">
          {oneCol.map((p, index) =>
            EvoGridPokemon(
              p.id,
              p.method,
              pairId,
              pokemonList,
              zeroCol[index] && !zeroCol[index].can_evolve
            )
          )}
        </div>
      )}
      {twoCol.length > 0 && (
        <div className="col-span-2 flex flex-col items-center justify-center gap-2">
          {twoCol.map((p, index) =>
            EvoGridPokemon(
              p.id,
              p.method,
              pairId,
              pokemonList,
              oneCol[index] && !oneCol[index].can_evolve
            )
          )}
        </div>
      )}
    </>
  );
}

function EvoGridPokemon(
  id: number,
  method: string,
  pairId: string,
  pokemonList: ListPokemon[],
  padding: boolean
) {
  if (padding) {
    return (
      <div className="flex flex-row items-center gap-2" key={`padding${id}`}>
        <div className="relative h-[125px] justify-center p-[8px] text-[14px] w-full" />
        <div className="relative h-[125px] justify-center p-[8px] text-[14px] w-full" />
      </div>
    );
  }

  const p = pokemonList.find((p) => p.id == id)!;
  return (
    <div
      className="relative flex flex-row justify-center items-center gap-1 w-full"
      key={p.id}
    >
      {method.length > 0 && (
        <div className="relative flex flex-col justify-center items-center z-0 w-[65px] h-[125px]">
          <p
            className="text-detail-container-base-detail bg-opacity-50 material-symbols-outlined absolute"
            style={{ fontSize: "100px" }}
          >
            arrow_right
          </p>
          <p className="relative z-10 text-center text-[12px] text-detail-container-on">
            {method}
          </p>
        </div>
      )}
      <Link
        className="relative h-[125px] min-w-[85px] max-w-[85px] justify-center bg-detail-container-3 p-[8px] rounded-xl text-[14px] cursor-pointer"
        key={p.id}
        href={`/dex/${pairId}/pokemon/${p.id}`}
      >
        <div className="absolute z-0 inset-0 mb-[-15px] mr-[-10px] text-right flex items-end justify-end">
          <p className="text-detail-container-detail text-[25px] font-bold text-right bg-opacity-50 p-4">
            {p.national_id}
          </p>
        </div>
        <div className="flex flex-col items-center">
          <img src={`/images/pokemon/art/${p.id}.png`} width={65} />
          <p className="z-10 w-[110%] text-center">{p.name}</p>
          <div className="flex flex-row gap-2 mt-[0.5vh] z-10">
            {p.types.map((t, index) => (
              <img
                src={`/images/icons/types/${t}.png`}
                width={18}
                height={18}
                key={`type-${index}-${p.id}`}
              />
            ))}
          </div>
        </div>
      </Link>
    </div>
  );
}

import Page from "@/components/pageComponent";
import Pokemon from "../../../../data/all/pokemon.json";
import { PokedexMobile } from "./pokedexMobile";
import { PokedexDesktop } from "./pokedexDesktop";
import Dexes from "../../../../data/dexes.json";

export default async function PokedexPage({
  params,
}: {
  params: { pair_id: string };
}) {
  const urlParams = await params;
  const pairId = urlParams.pair_id;
  const filteredPokemon = Pokemon.filter((p) =>
    pairId === "all" ? p : p.available_in.includes(pairId)
  );
  const dexes: string[] = pairId === "all" ? [] : Dexes[pairId as keyof object];
  return (
    <Page
      pageName="Pokédex"
      pageType="pokedex"
      pairId={pairId}
      itemId={undefined}
      pairs={undefined}
    >
      <div className="block md:hidden">
        <PokedexMobile
          pairId={pairId}
          pokemon={filteredPokemon}
          dexes={dexes.filter((d) => d !== "National")}
        />
      </div>
      <div className="hidden md:block overflow-y-hidden">
        <PokedexDesktop
          pairId={pairId}
          pokemon={filteredPokemon}
          dexes={dexes.filter((d) => d !== "National")}
        />
      </div>
    </Page>
  );
}

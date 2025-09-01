import Page from "@/components/pageComponent";
import Abilities from "../../../../data/all/abilities.json";
import { AbilitiesMobile } from "./abilitiesMobile";
import { AbilitiesDesktop } from "./abilitiesDesktop";
import { redirect } from "next/navigation";

export default async function AbilitiesPage({
  params,
}: {
  params: { pair_id: string };
}) {
  const urlParams = await params;
  const pairId = urlParams.pair_id;

  if (["RB", "Ye", "LGPE", "GO"].includes(pairId)) {
    redirect("/dex/all/abilities");
  }

  const filteredAbilities = Abilities.filter((p) =>
    pairId === "all" ? p : p.available_in.includes(pairId)
  );
  return (
    <Page
      pageName="Abilities"
      pageType="abilities"
      pairId={pairId}
      itemId={undefined}
      pairs={undefined}
    >
      <div className="block md:hidden pt-[7vh]">
        <AbilitiesMobile pairId={pairId} abilities={filteredAbilities} />
      </div>
      <div className="hidden md:block overflow-y-hidden">
        <AbilitiesDesktop pairId={pairId} abilities={filteredAbilities} />
      </div>
    </Page>
  );
}

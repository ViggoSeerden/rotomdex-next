import Page from "@/components/pageComponent";
import Moves from "../../../../data/all/moves.json";
import { MovesMobile } from "./movesMobile";
import { MovesDesktop } from "./movesDesktop";

export default async function MovesPage({
  params,
}: {
  params: { pair_id: string };
}) {
  const urlParams = await params;
  const pairId = urlParams.pair_id;
  const filteredMoves = Moves.filter((p) =>
    pairId === "all" ? p : p.available_in.includes(pairId)
  );
  return (
    <Page
      pageName="Moves"
      pageType="moves"
      pairId={pairId}
      itemId={undefined}
      pairs={undefined}
    >
      <div className="block md:hidden pt-[7vh]">
        <MovesMobile pairId={pairId} moves={filteredMoves} />
      </div>
      <div className="hidden md:block overflow-y-hidden">
        <MovesDesktop pairId={pairId} moves={filteredMoves} />
      </div>
    </Page>
  );
}

import { PropsWithChildren } from "react";
import MenuMobile from "./navigation/menuMobile";
import MenuDesktop from "./navigation/menuDesktop";
import Header from "./navigation/header";
import { Pairs } from "@/utils/types";

export default function Page({
  pageName,
  pageType,
  pairId,
  itemId,
  pairs,
  children,
}: PropsWithChildren<{
  pageName: string;
  pageType: string;
  pairId: string;
  itemId: number | undefined;
  pairs: Pairs | undefined;
}>) {
  return (
    <div className="h-full overflow-hidden">
      <div className="block md:hidden">
        {itemId && pairs ? (
          <Header
            pageName={pageName}
            pairId={pairId}
            pairs={pairs}
            itemId={itemId}
            itemType={pageType}
          />
        ) : (
          <MenuMobile pageName={pageName} pageType={pageType} />
        )}
        <div className="h-[95vh] overflow-y-scroll">{children}</div>
      </div>
      <div className="hidden md:flex flex-row">
        <MenuDesktop pageName={pageName} pageType={pageType} />
        <div className="mt-[60px] h-full w-full overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}

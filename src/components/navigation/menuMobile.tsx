"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { GetGameColor, GetGameText, GetPairs } from "./gameText";

export default function MenuMobile({
  pageName,
  pageType,
}: {
  pageName: string;
  pageType: string;
}) {
  const params = useParams<{ pair_id: string }>();
  const [menuOpen, setMenuOpen] = useState(false);
  const allPairs = GetPairs();
  if (pageType === "abilities") {
    delete allPairs["GO"];
    delete allPairs["RB"];
    delete allPairs["Ye"];
    delete allPairs["LGPE"];
    delete allPairs["LZ-A"];
  }
  const [pairs] = useState(allPairs);
  const [gameSwitcherOpen, setGameSwitcherOpen] = useState(false);

  return (
    <div className="absolute w-full top-0 z-20">
      <div
        className={`absolute w-full h-[60px] bg-menu border-0 flex flex-row justify-between items-center px-[16px] text-menu-on z-20 ${
          menuOpen ? "" : "shadow-md shadow-gray-500"
        }`}
      >
        <div className="flex gap-5 items-center z-30">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <span className="material-symbols-outlined mt-[10px]">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
          <span>{pageName}</span>
        </div>
        {pageName != "Settings" && (
          <div onClick={() => setGameSwitcherOpen(true)}>
            {GetGameText(params.pair_id)}
          </div>
        )}
      </div>
      {gameSwitcherOpen && (
        <>
          <div
            className="fixed h-[100vh] w-[100vw] top-0 bg-black opacity-50 z-20 overflow-hidden flex flex-col justify-center"
            onClick={() => setGameSwitcherOpen(false)}
          />
          <div className="fixed h-[70vh] w-full bottom-0 bg-switch rounded-t-2xl p-[16px] flex flex-col gap-5 z-20 overflow-scroll py-[48px]">
            <Link
              className="flex flex-row w-full rounded-xl"
              key={"All"}
              href={`/dex/all/${pageType}`}
            >
              <button
                className={`bg-switch-button text-switch-button-on p-[8px] w-full h-full`}
              >
                All Versions
              </button>
            </Link>
            {Object.entries(pairs).map(([key, value]) => (
              <Link
                className="flex flex-row w-full rounded-xl"
                key={key}
                href={`/dex/${key}/${pageType}`}
              >
                {value.map((g) => (
                  <button
                    className={`${GetGameColor(
                      g.version
                    )} p-[8px] w-full h-full`}
                    key={g.version}
                  >
                    {g.version}
                  </button>
                ))}
              </Link>
            ))}
            {/* {GameSelection2(pageType)} */}
          </div>
        </>
      )}
      {menuOpen && (
        <>
          <div
            className="fixed w-[100vw] h-[100vh] bg-black opacity-50 z-20"
            onClick={() => setMenuOpen(false)}
          />
          <div className="fixed left-0 h-[100vh] w-[60vw] bg-menu z-20 text-menu-on rounded-r-xl">
            <div
              className="h-[20vh] bg-menu-head flex justify-center items-center rounded-tr-xl"
              onClick={() => setMenuOpen(false)}
            >
              <img
                src="/images/rotom/rotomHQNoBG.png"
                height={120}
                width={120}
              />
            </div>
            <div className={`flex flex-col justify-between py-[16px]`}>
              <div className="flex flex-col justify-start gap-[8px] px-[16px]">
                <Link
                  href={`/dex/all/pokemon`}
                  className={`h-[56px] rounded-[100px] text-left px-[16px] flex items-center gap-[8px] ${
                    pageName === "Pokédex" ? "bg-menu-selected" : ""
                  }`}
                >
                  <span className="material-symbols-outlined text-[24px] mt-[1px]">
                    adjust
                  </span>{" "}
                  Pokédex
                </Link>
                <Link
                  href={`/dex/all/moves`}
                  className={`h-[56px] rounded-[100px] text-left px-[16px] flex items-center gap-[8px] ${
                    pageName === "Moves" ? "bg-menu-selected" : ""
                  }`}
                >
                  <img
                    src="/images/icons/moves/physical.png"
                    width={24}
                    height={24}
                  />
                  Moves
                </Link>
                <Link
                  href={`/dex/all/abilities`}
                  className={`h-[56px] rounded-[100px] text-left px-[16px] flex items-center gap-[8px] ${
                    pageName === "Abilities" ? "bg-menu-selected" : ""
                  }`}
                >
                  <span className="material-symbols-outlined text-[24px] mt-[1px]">
                    shield_with_heart
                  </span>{" "}
                  Abilities
                </Link>
                <Link
                  href={`/dex/all/items`}
                  className={`h-[56px] rounded-[100px] text-left px-[16px] flex items-center gap-[8px] ${
                    pageName === "Items" ? "bg-menu-selected" : ""
                  }`}
                >
                  <span className="material-symbols-outlined text-[24px] mt-[1px]">
                    personal_bag
                  </span>{" "}
                  Items
                </Link>
              </div>
              <div className="border-b-2 border-b-menu-on m-[16px]" />
              {/* <div className="flex flex-col justify-start text-surface-container-on px-[16px]">
                <Link
                  href="/guide"
                  className={`h-[56px] rounded-[100px] text-left px-[16px] flex items-center gap-[8px] ${
                    pageName === "Guide" ? "bg-menu-selected" : ""
                  }`}
                >
                  <span className="material-symbols-outlined text-[24px] mt-[1px]">
                    developer_guide
                  </span>{" "}
                  Guide
                </Link>
              </div> */}
              <div className="flex flex-col justify-start text-surface-container-on px-[16px]">
                <Link
                  href="/settings"
                  className={`h-[56px] rounded-[100px] text-left px-[16px] flex items-center gap-[8px] ${
                    pageName === "Settings" ? "bg-menu-selected" : ""
                  }`}
                >
                  <span className="material-symbols-outlined text-[24px] mt-[1px]">
                    settings
                  </span>{" "}
                  Settings
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { GetGameColor, GetGameText, GetPairs } from "./gameText";

export default function MenuDesktop({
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
    <>
      <div
        className={`absolute w-full h-[60px] bg-menu border-0 flex flex-row justify-between items-center px-[16px] text-menu-on z-20 ${
          menuOpen ? "" : "shadow-sm shadow-gray-500"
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
      <div
        className="fixed w-[100vw] h-[100vh] bg-black opacity-50 z-20 md:hidden"
        onClick={() => setMenuOpen(false)}
      />
      <div
        className="fixed md:relative left-0 mt-[60px] h-[100vh] w-[15vw] bg-menu z-20 text-menu-on"
        style={{ width: menuOpen ? "200px" : "60px" }}
      >
        <div className={`flex flex-col justify-between py-[16px]`}>
          <div className="flex flex-col justify-start gap-[8px] px-[8px]">
            <Link
              href={`/dex/all/pokemon`}
              className={`h-[56px] rounded-[100px] text-left px-[8px] flex items-center justify-center gap-[8px] ${
                pageName === "Pokédex" ? "bg-menu-selected" : ""
              }`}
              style={{ justifyContent: menuOpen ? "flex-start" : "center" }}
            >
              <span className="material-symbols-outlined text-[24px] mt-[1px]">
                adjust
              </span>{" "}
              {menuOpen && "Pokédex"}
            </Link>
            <Link
              href={`/dex/all/moves`}
              className={`h-[56px] rounded-[100px] text-left px-[8px] flex items-center gap-[8px] ${
                pageName === "Moves" ? "bg-menu-selected" : ""
              }`}
              style={{ justifyContent: menuOpen ? "flex-start" : "center" }}
            >
              <img
                src="/images/icons/moves/physical.png"
                style={{ width: "24px", height: "24px" }}
              />
              {menuOpen && "Moves"}
            </Link>
            <Link
              href={`/dex/all/abilities`}
              className={`h-[56px] rounded-[100px] text-left px-[8px] flex items-center gap-[8px] ${
                pageName === "Abilities" ? "bg-menu-selected" : ""
              }`}
              style={{ justifyContent: menuOpen ? "flex-start" : "center" }}
            >
              <span className="material-symbols-outlined text-[24px] mt-[1px]">
                shield_with_heart
              </span>{" "}
              {menuOpen && "Abilities"}
            </Link>
            <Link
              href={`/dex/all/items`}
              className={`h-[56px] rounded-[100px] text-left px-[8px] flex items-center gap-[8px] ${
                pageName === "Items" ? "bg-menu-selected" : ""
              }`}
              style={{ justifyContent: menuOpen ? "flex-start" : "center" }}
            >
              <span className="material-symbols-outlined text-[24px] mt-[1px]">
                personal_bag
              </span>{" "}
              {menuOpen && "Items"}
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
          <div className="flex flex-col justify-start text-surface-container-on px-[8px]">
            <Link
              href="/settings"
              className={`h-[56px] rounded-[100px] text-left px-[8px] flex items-center gap-[8px] ${
                pageName === "Settings" ? "bg-menu-selected" : ""
              }`}
              style={{ justifyContent: menuOpen ? "flex-start" : "center" }}
            >
              <span className="material-symbols-outlined text-[24px] mt-[1px]">
                settings
              </span>{" "}
              {menuOpen && "Settings"}
            </Link>
          </div>
        </div>
      </div>
      {gameSwitcherOpen && (
        <>
          <div
            className="fixed h-[100vh] w-[100vw] top-0 bg-black opacity-50 z-20 overflow-hidden flex flex-col justify-center"
            onClick={() => setGameSwitcherOpen(false)}
          />
          <div className="fixed rounded-2xl h-[50vh] max-w-[400px] w-[50vw] mt-[25vh] ml-[40vw] bg-switch rounded-t-2xl p-[16px] flex flex-col gap-5 z-20 overflow-scroll py-[48px]">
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
    </>
  );
}

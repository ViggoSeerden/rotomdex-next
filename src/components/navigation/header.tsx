"use client";

import Link from "next/link";
import { useState } from "react";
import { GetGameColor, GetGameText } from "./gameText";
import { Pairs } from "@/utils/types";

export default function Header({
  pageName,
  pairId,
  pairs,
  itemId,
  itemType,
}: {
  pageName: string;
  pairId: string;
  pairs: Pairs;
  itemId: number;
  itemType: string;
}) {
  const [gameSwitcherOpen, setGameSwitcherOpen] = useState(false);

  return (
    <>
      <div
        className={`absolute w-full h-[7vh] bg-menu border-0 flex flex-row justify-between items-center px-[16px] text-menu-on z-50 shadow-md shadow-gray-500 mb-[8vh]`}
      >
        <div className="flex gap-5 items-center z-30">
          <Link href={`/dex/${pairId}/pokemon`}>
            <span className="material-symbols-outlined mt-[10px]">
              arrow_back
            </span>
          </Link>
          <span>{pageName}</span>
        </div>
        <div onClick={() => setGameSwitcherOpen(true)}>
          {GetGameText(pairId)}
        </div>
      </div>
      {gameSwitcherOpen && (
        <>
          <div
            className="fixed h-[100vh] w-[100vw] top-0 bg-black opacity-50 z-20 overflow-hidden flex flex-col justify-center"
            onClick={() => setGameSwitcherOpen(false)}
          />
          <div className="fixed h-[70vh] w-full bottom-0 bg-switch text-switch-on rounded-t-2xl p-[16px] flex flex-col gap-5 z-50 overflow-scroll py-[48px]">
            {Object.entries(pairs).map(([key, value]) => (
              <Link
                className="flex flex-row w-full rounded-xl"
                key={key}
                href={`/dex/${key}/${itemType}/${itemId}`}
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
          </div>
        </>
      )}
    </>
  );
}

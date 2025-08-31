"use client";
import React, { useEffect, useState } from "react";

export function ScrollToTopBtn() {
  const [visible, setVisible] = useState(false);

  const toggleVisible = () => {
    if (window.pageYOffset > 300) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisible);
    return () => window.removeEventListener("scroll", toggleVisible);
  }, []);

  return (
    <button
      className={`fixed bottom-8 right-8 rounded-[100px] bg-dex-fab p-[16px] shadow-lg z-20  ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <span className="material-symbols-outlined text-dex-fab-on font-[24px]">
        keyboard_arrow_up
      </span>
    </button>
  );
}

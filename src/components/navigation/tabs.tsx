import { Dispatch, SetStateAction } from "react";

export default function TabBar({
  currentTab,
  setTab,
}: {
  currentTab: string;
  setTab: Dispatch<SetStateAction<string>>;
}) {
  const tabs = [
    {
      name: "General",
      icon: "info",
      iconType: "material",
    },
    {
      name: "Battle",
      icon: "/images/icons/moves/physical.png",
      iconType: "local",
    },
    {
      name: "Details",
      icon: "more_horiz",
      iconType: "material",
    },
  ];

  return (
    <div className="fixed bottom-0 z-40 h-[60px] w-full bg-tab flex flex-row justify-around items-center text-tab-on px-[8px]">
      {tabs.map((tab) => (
        <div
          className={`flex flex-col justify-center items-center w-1/4 ${
            currentTab === tab.name
              ? " bg-tab-selected py-[2px] px-[16px] rounded-[100px]"
              : ""
          }`}
          onClick={() => setTab(tab.name)}
          key={tab.name}
        >
          {tab.iconType === "material" ? (
            <span className="material-symbols-outlined w-[24px] h-[24px]">
              {tab.icon}
            </span>
          ) : (
            <div className="w-[24px] h-[24px]">
              <img src={tab.icon} width={24} height={24} />
            </div>
          )}
          <span>{tab.name}</span>
        </div>
      ))}
    </div>
  );
}

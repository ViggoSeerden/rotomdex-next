import { Game, Pairs } from "@/utils/types";
import Games from "../../data/games.json";
import Link from "next/link";

export const GetGameText = (pair_id: string) => {
  switch (pair_id) {
    case "LZ-A":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-[#31ca56]">LZ-A</div>
      );
    case "ScVi":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#FF2400] to-[#7F00FF]">
          ScVi
        </div>
      );
    case "LA":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-[#36597B]">LA</div>
      );
    case "BDSP":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#44BAE5] to-[#DA7D99]">
          BDSP
        </div>
      );
    case "SwSh":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#00A1E9] to-[#BF004F]">
          SwSh
        </div>
      );
    case "LGPE":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#F5DA26] to-[#D4924B]">
          LGPE
        </div>
      );
    case "USUM":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#E95B2B] to-[#226DB5]">
          USUM
        </div>
      );
    case "SM":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#F1912B] to-[#5599CA]">
          SM
        </div>
      );
    case "ORAS":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#AB2813] to-[#26649C]">
          ORAS
        </div>
      );
    case "XY":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#025DA6] to-[#EA1A3E]">
          XY
        </div>
      );
    case "B2W2":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#303E51] to-[#EBC5C3]">
          B2W2
        </div>
      );
    case "BW":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#444444] to-[#E1E1E1]">
          BW
        </div>
      );
    case "HGSS":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#E8B502] to-[#AAB9CF]">
          HGSS
        </div>
      );
    case "Pl":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-[#A0A08D]">Pl</div>
      );
    case "DP":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#90BEED] to-[#DD7CB1]">
          DP
        </div>
      );
    case "XD":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-[#604E82]">XD</div>
      );
    case "Co":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-[#B6CAE4]">Co</div>
      );
    case "FRLG":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#F15C01] to-[#9FDC00]">
          FRLG
        </div>
      );
    case "Em":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-[#009652]">Em</div>
      );
    case "RS":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#CD2236] to-[#3D51A7]">
          RS
        </div>
      );
    case "Cr":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-[#4FD9FF]">Cr</div>
      );
    case "GS":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#DAA520] to-[#C0C0C0]">
          GS
        </div>
      );
    case "Ye":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-[#FFD733]">Ye</div>
      );
    case "RB":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r from-[#DA3914] to-[#2E50D8]">
          RB
        </div>
      );
    case "GO":
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-gradient-to-r bg-[#0161AF]">
          GO
        </div>
      );
    default:
      return (
        <div className="py-[4px] px-[8px] rounded-lg bg-switch-button text-switch-button-on">
          All
        </div>
      );
  }
};

export const GetGameColor = (version: string) => {
  switch (version) {
    case "GO":
      return "bg-[#0161AF] text-white";
    case "Red":
      return "bg-[#DA3914] text-white";
    case "Blue":
      return "bg-[#2E50D8] text-white";
    case "Yellow":
      return "bg-[#FFD733] text-black";
    case "Gold":
      return "bg-[#DAA520] text-black";
    case "Silver":
      return "bg-[#C0C0C0] text-black";
    case "Crystal":
      return "bg-[#4FD9FF] text-black";
    case "Ruby":
      return "bg-[#CD2236] text-white";
    case "Sapphire":
      return "bg-[#3D51A7] text-white";
    case "Emerald":
      return "bg-[#009652] text-white";
    case "Fire Red":
      return "bg-[#F15C01] text-white";
    case "Leaf Green":
      return "bg-[#9FDC00] text-black";
    case "Colosseum":
      return "bg-[#B6CAE4] text-black";
    case "XD: Gale of Darkness":
      return "bg-[#604E82] text-white";
    case "Diamond":
      return "bg-[#90BEED] text-black";
    case "Pearl":
      return "bg-[#DD7CB1] text-black";
    case "Platinum":
      return "bg-[#A0A08D] text-black";
    case "HeartGold":
      return "bg-[#E8B502] text-black";
    case "SoulSilver":
      return "bg-[#AAB9CF] text-black";
    case "Black":
      return "bg-[#444444] text-white";
    case "White":
      return "bg-[#E1E1E1] text-black";
    case "Black 2":
      return "bg-[#303E51] text-white";
    case "White 2":
      return "bg-[#EBC5C3] text-black";
    case "X":
      return "bg-[#025DA6] text-white";
    case "Y":
      return "bg-[#EA1A3E] text-white";
    case "Omega Ruby":
      return "bg-[#AB2813] text-white";
    case "Alpha Sapphire":
      return "bg-[#26649C] text-white";
    case "Sun":
      return "bg-[#F1912B] text-black";
    case "Moon":
      return "bg-[#5599CA] text-black";
    case "Ultra Sun":
      return "bg-[#E95B2B] text-white";
    case "Ultra Moon":
      return "bg-[#226DB5] text-white";
    case "Lets GO: Pikachu":
      return "bg-[#F5DA26] text-black";
    case "Lets GO: Eevee":
      return "bg-[#D4924B] text-black";
    case "Sword":
      return "bg-[#00A1E9] text-white";
    case "Shield":
      return "bg-[#BF004F] text-white";
    case "Brilliant Diamond":
      return "bg-[#44BAE5] text-black";
    case "Shining Pearl":
      return "bg-[#DA7D99] text-black";
    case "Legends: Arceus":
      return "bg-[#36597B] text-white";
    case "Scarlet":
      return "bg-[#FF2400] text-white";
    case "Violet":
      return "bg-[#7F00FF] text-white";
    case "Legends: Z-A":
      return "bg-[#31ca56] text-black";
    default:
      return "bg-[#0161AF] text-white";
  }
};

export const GetPairs = () => {
  const pairs: Pairs = {};
  Games.forEach((g) => {
    if (!pairs[g.pair_id as keyof object]) {
      pairs[g.pair_id] = [];
    }
    pairs[g.pair_id].push(g);
  });
  return pairs;
};

export const GetPairsByGeneration = () => {
  const generations: Pairs[] = [];
  Games.forEach((g) => {
    if (generations.length < g.generation || g.generation === 0) {
      generations.push({});
    }
    if (!generations[g.generation - 1][g.pair_id]) {
      generations[g.generation - 1][g.pair_id] = [];
    }
    generations[g.generation - 1][g.pair_id].push(g);
  });
  return generations;
};

export const GameSelection = () => {
  const generations = GetPairsByGeneration();
  return (
    <div className="flex flex-col justify-center items-center w-full gap-3">
      <div className="px-[8px] pt-[12px] rounded-lg bg-primary-container-on w-full text-center text-white">
        All
      </div>
      <div>
        <p className="text-center text-[24px] text-switch-on">Generation 1</p>
        <div className="grid grid-cols-3 gap-3">
          <div className="grid col-span-2">
            <div className="flex flex-row justify-around items-center w-full h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/1.png" className="h-[100px]" />
                <p>Red</p>
              </div>
              <p>&</p>
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/2.png" className="h-[100px]" />
                <p>Blue</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col col-span-1 justify-center items-center w-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <img src="/images/games/3.png" className="h-[100px] w-[100px]" />
            <p>Yellow</p>
          </div>
        </div>
      </div>
      <div>
        <p className="text-center text-[24px] text-switch-on">Generation 2</p>
        <div className="grid grid-cols-3 gap-3">
          <div className="grid col-span-2">
            <div className="flex flex-row justify-around items-center w-full h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/4.png" className="h-[100px]" />
                <p>Gold</p>
              </div>
              <p>&</p>
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/5.png" className="h-[100px]" />
                <p>Silver</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col col-span-1 justify-center items-center w-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <img src="/images/games/6.png" className="h-[100px]" />
            <p>Crystal</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-center text-[24px] text-switch-on">Generation 3</p>
        <div className="grid grid-cols-3 gap-3">
          <div className="grid col-span-2">
            <div className="flex flex-row justify-around items-center w-full h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/7.png" className="h-[100px]" />
                <p>Ruby</p>
              </div>
              <p>&</p>
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/8.png" className="h-[100px]" />
                <p>Sapphire</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col col-span-1 justify-center items-center w-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <img src="/images/games/9.png" className="h-[100px]" />
            <p>Emerald</p>
          </div>
        </div>
        <div className="w-full flex flex-row justify-center">
          <div className="flex flex-row justify-around items-center w-2/3 h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/10.png" className="h-[100px]" />
              <p>FireRed</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/11.png" className="h-[100px]" />
              <p>LeafGreen</p>
            </div>
          </div>
        </div>
        <div className="flex flex-row gap-3">
          <div className="flex flex-col col-span-1 justify-center items-center w-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <img src="/images/games/12.png" className="h-[100px]" />
            <p>Colosseum</p>
          </div>
          <div className="flex flex-col col-span-1 justify-center items-center w-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <img src="/images/games/13.png" className="h-[100px]" />
            <p>XD: Gale of Darkness</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-center text-[24px] text-switch-on">Generation 4</p>
        <div className="grid grid-cols-3 gap-3">
          <div className="grid col-span-2">
            <div className="flex flex-row justify-around items-center w-full h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/14.png" className="h-[100px]" />
                <p>Diamond</p>
              </div>
              <p>&</p>
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/15.png" className="h-[100px]" />
                <p>Pearl</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col col-span-1 justify-center items-center w-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <img src="/images/games/16.png" className="h-[100px]" />
            <p>Platinum</p>
          </div>
        </div>
        <div className="w-full flex flex-row justify-center">
          <div className="flex flex-row justify-around items-center w-2/3 h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/17.png" className="h-[100px]" />
              <p>HeartGold</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/18.png" className="h-[100px]" />
              <p>SoulSilver</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 w-full">
        <p className="text-center text-[24px] text-switch-on">Generation 5</p>
        <div className="w-full flex flex-row justify-center">
          <div className="flex flex-row justify-around items-center w-2/3 h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/19.png" className="h-[100px]" />
              <p>Black</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/20.png" className="h-[100px]" />
              <p>White</p>
            </div>
          </div>
        </div>
        <div className="w-full flex flex-row justify-center">
          <div className="flex flex-row justify-around items-center w-2/3 h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/21.png" className="h-[100px]" />
              <p>Black 2</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/22.png" className="h-[100px]" />
              <p>White 2</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 w-full">
        <p className="text-center text-[24px] text-switch-on">Generation 6</p>
        <div className="w-full flex flex-row justify-center">
          <div className="flex flex-row justify-around items-center w-2/3 h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/23.png" className="h-[100px]" />
              <p>X</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/24.png" className="h-[100px]" />
              <p>Y</p>
            </div>
          </div>
        </div>
        <div className="w-full flex flex-row justify-center">
          <div className="flex flex-row justify-around items-center w-2/3 h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/25.png" className="h-[100px]" />
              <p>Omega Ruby</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/26.png" className="h-[100px]" />
              <p>Alpha Sapphire</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 w-full">
        <p className="text-center text-[24px] text-switch-on">Generation 7</p>
        <div className="w-full flex flex-row justify-center">
          <div className="flex flex-row justify-around items-center w-2/3 h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/27.png" className="h-[100px]" />
              <p>Sun</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/28.png" className="h-[100px]" />
              <p>Moon</p>
            </div>
          </div>
        </div>
        <div className="w-full flex flex-row justify-center">
          <div className="flex flex-row justify-around items-center w-2/3 h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/29.png" className="h-[100px]" />
              <p>Ultra Sun</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/30.png" className="h-[100px]" />
              <p>Ultra Moon</p>
            </div>
          </div>
        </div>
        <div className="w-full flex flex-row justify-center">
          <div className="flex flex-row justify-around items-center w-2/3 h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/31.png" className="h-[100px]" />
              <p>Lets GO: Pikachu</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/32.png" className="h-[100px]" />
              <p>Lets GO: Eevee</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 w-full">
        <p className="text-center text-[24px] text-switch-on">Generation 8</p>
        <div className="w-full flex flex-row justify-center">
          <div className="flex flex-row justify-around items-center w-2/3 h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/33.png" className="h-[100px]" />
              <p>Sword</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/34.png" className="h-[100px]" />
              <p>Shield</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="grid col-span-2">
            <div className="flex flex-row justify-around items-center w-full h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/35.png" className="h-[100px]" />
                <p>Brilliant Diamond</p>
              </div>
              <p>&</p>
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/36.png" className="h-[100px]" />
                <p>Shining Pearl</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col col-span-1 justify-center items-center w-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <img src="/images/games/37.png" className="h-[100px]" />
            <p>Legends: Arceus</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 w-full">
        <p className="text-center text-[24px] text-switch-on">Generation 9</p>
        <div className="grid grid-cols-3 gap-3">
          <div className="grid col-span-2">
            <div className="flex flex-row justify-around items-center w-full h-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/38.png" className="h-[100px]" />
                <p>Scarlet</p>
              </div>
              <p>&</p>
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/39.png" className="h-[100px]" />
                <p>Violet</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col col-span-1 justify-center items-center w-full bg-surface-container-high rounded-xl px-[8px] pt-[12px]">
            <img src="/images/games/40.png" className="h-[100px]" />
            <p>Legends: Z-A</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const GameSelection2 = (pageType: string) => {
  return (
    <div className="flex flex-col justify-center items-center w-full gap-3 text-detail-container-on">
      <div>
        <p className="text-center text-[24px] text-switch-on">Generation 1</p>
        <div className="grid grid-cols-3 gap-3">
          <Link href={`/dex/RB/${pageType}`} className="grid col-span-2">
            <div className="flex flex-row justify-around items-center w-full h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]">
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/1.png" className="h-[80px]" />
                <p>Red</p>
              </div>
              <p>&</p>
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/2.png" className="h-[80px]" />
                <p>Blue</p>
              </div>
            </div>
          </Link>
          <Link
            href={`/dex/Ye/${pageType}`}
            className="flex flex-col col-span-1 justify-center items-center w-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <img src="/images/games/3.png" className="h-[80px] w-[80px]" />
            <p>Yellow</p>
          </Link>
        </div>
      </div>
      <div>
        <p className="text-center text-[24px] text-switch-on">Generation 2</p>
        <div className="grid grid-cols-3 gap-3">
          <div className="grid col-span-2">
            <Link
              href={`/dex/GS/${pageType}`}
              className="flex flex-row justify-around items-center w-full h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
            >
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/4.png" className="h-[80px]" />
                <p>Gold</p>
              </div>
              <p>&</p>
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/5.png" className="h-[80px]" />
                <p>Silver</p>
              </div>
            </Link>
          </div>
          <Link
            href={`/dex/Cr/${pageType}`}
            className="flex flex-col col-span-1 justify-center items-center w-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <img src="/images/games/6.png" className="h-[80px]" />
            <p>Crystal</p>
          </Link>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-center text-[24px] text-switch-on">Generation 3</p>
        <div className="grid grid-cols-3 gap-3">
          <div className="grid col-span-2">
            <Link
              href={`/dex/RS/${pageType}`}
              className="flex flex-row justify-around items-center w-full h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
            >
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/7.png" className="h-[80px]" />
                <p>Ruby</p>
              </div>
              <p>&</p>
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/8.png" className="h-[80px]" />
                <p>Sapphire</p>
              </div>
            </Link>
          </div>
          <Link
            href={`/dex/Em/${pageType}`}
            className="flex flex-col col-span-1 justify-center items-center w-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <img src="/images/games/9.png" className="h-[80px]" />
            <p>Emerald</p>
          </Link>
        </div>
        <div className="w-full flex flex-row justify-center">
          <Link
            href={`/dex/FRLG/${pageType}`}
            className="flex flex-row justify-around items-center w-2/3 h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/10.png" className="h-[80px]" />
              <p>FireRed</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/11.png" className="h-[80px]" />
              <p>LeafGreen</p>
            </div>
          </Link>
        </div>
        <div className="flex flex-row gap-3">
          <Link
            href={`/dex/Co/${pageType}`}
            className="flex flex-col col-span-1 justify-center items-center w-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <img src="/images/games/12.png" className="h-[80px]" />
            <p>Colosseum</p>
          </Link>
          <Link
            href={`/dex/XD/${pageType}`}
            className="flex flex-col col-span-1 justify-center items-center w-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <img src="/images/games/13.png" className="h-[80px]" />
            <p className="text-center">XD: Gale of Darkness</p>
          </Link>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-center text-[24px] text-switch-on">Generation 4</p>
        <div className="grid grid-cols-3 gap-3">
          <div className="grid col-span-2">
            <Link
              href={`/dex/DP/${pageType}`}
              className="flex flex-row justify-around items-center w-full h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
            >
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/14.png" className="h-[80px]" />
                <p>Diamond</p>
              </div>
              <p>&</p>
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/15.png" className="h-[80px]" />
                <p>Pearl</p>
              </div>
            </Link>
          </div>
          <Link
            href={`/dex/Pl/${pageType}`}
            className="flex flex-col col-span-1 justify-center items-center w-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <img src="/images/games/16.png" className="h-[80px]" />
            <p>Platinum</p>
          </Link>
        </div>
        <div className="w-full flex flex-row justify-center">
          <Link
            href={`/dex/HGSS/${pageType}`}
            className="flex flex-row justify-around items-center w-2/3 h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/17.png" className="h-[80px]" />
              <p>HeartGold</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/18.png" className="h-[80px]" />
              <p>SoulSilver</p>
            </div>
          </Link>
        </div>
      </div>
      <div className="flex flex-col gap-3 w-full">
        <p className="text-center text-[24px] text-switch-on">Generation 5</p>
        <Link
          href={`/dex/BW/${pageType}`}
          className="w-full flex flex-row justify-center"
        >
          <div className="flex flex-row justify-around items-center w-2/3 h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]">
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/19.png" className="h-[80px]" />
              <p>Black</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/20.png" className="h-[80px]" />
              <p>White</p>
            </div>
          </div>
        </Link>
        <Link
          href={`/dex/B2W2/${pageType}`}
          className="w-full flex flex-row justify-center"
        >
          <div className="flex flex-row justify-around items-center w-2/3 h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]">
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/21.png" className="h-[80px]" />
              <p>Black 2</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/22.png" className="h-[80px]" />
              <p>White 2</p>
            </div>
          </div>
        </Link>
      </div>
      <div className="flex flex-col gap-3 w-full">
        <p className="text-center text-[24px] text-switch-on">Generation 6</p>
        <div className="w-full flex flex-row justify-center">
          <Link
            href={`/dex/XY/${pageType}`}
            className="flex flex-row justify-around items-center w-2/3 h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/23.png" className="h-[80px]" />
              <p>X</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/24.png" className="h-[80px]" />
              <p>Y</p>
            </div>
          </Link>
        </div>
        <div className="w-full flex flex-row justify-center">
          <Link
            href={`/dex/ORAS/${pageType}`}
            className="flex flex-row justify-around items-center w-2/3 h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/25.png" className="h-[80px]" />
              <p>Omega Ruby</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/26.png" className="h-[80px]" />
              <p>Alpha Sapphire</p>
            </div>
          </Link>
        </div>
      </div>
      <div className="flex flex-col gap-3 w-full">
        <p className="text-center text-[24px] text-switch-on">Generation 7</p>
        <div className="w-full flex flex-row justify-center">
          <Link
            href={`/dex/SM/${pageType}`}
            className="flex flex-row justify-around items-center w-2/3 h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/27.png" className="h-[80px]" />
              <p>Sun</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/28.png" className="h-[80px]" />
              <p>Moon</p>
            </div>
          </Link>
        </div>
        <div className="w-full flex flex-row justify-center">
          <Link
            href={`/dex/USUM/${pageType}`}
            className="flex flex-row justify-around items-center w-2/3 h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/29.png" className="h-[80px]" />
              <p>Ultra Sun</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/30.png" className="h-[80px]" />
              <p>Ultra Moon</p>
            </div>
          </Link>
        </div>
        <div className="w-full flex flex-row justify-center">
          <Link
            href={`/dex/LGPE/${pageType}`}
            className="flex flex-row justify-around items-center w-2/3 h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/31.png" className="h-[80px]" />
              <p>Lets GO: Pikachu</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/32.png" className="h-[80px]" />
              <p>Lets GO: Eevee</p>
            </div>
          </Link>
        </div>
      </div>
      <div className="flex flex-col gap-3 w-full">
        <p className="text-center text-[24px] text-switch-on">Generation 8</p>
        <div className="w-full flex flex-row justify-center">
          <Link
            href={`/dex/SwSh/${pageType}`}
            className="flex flex-row justify-around items-center w-2/3 h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/33.png" className="h-[80px]" />
              <p>Sword</p>
            </div>
            <p>&</p>
            <div className="flex flex-col justify-center items-center">
              <img src="/images/games/34.png" className="h-[80px]" />
              <p>Shield</p>
            </div>
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="grid col-span-2">
            <Link
              href={`/dex/BDSP/${pageType}`}
              className="flex flex-row justify-around items-center w-full h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
            >
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/35.png" className="h-[80px]" />
                <p>Brilliant Diamond</p>
              </div>
              <p>&</p>
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/36.png" className="h-[80px]" />
                <p>Shining Pearl</p>
              </div>
            </Link>
          </div>
          <Link
            href={`/dex/LA/${pageType}`}
            className="flex flex-col col-span-1 justify-center items-center w-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <img src="/images/games/37.png" className="h-[80px]" />
            <p className="text-center">Legends: Arceus</p>
          </Link>
        </div>
      </div>
      <div className="flex flex-col gap-3 w-full">
        <p className="text-center text-[24px] text-switch-on">Generation 9</p>
        <div className="grid grid-cols-3 gap-3">
          <div className="grid col-span-2">
            <Link
              href={`/dex/ScVi/${pageType}`}
              className="flex flex-row justify-around items-center w-full h-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
            >
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/38.png" className="h-[80px]" />
                <p>Scarlet</p>
              </div>
              <p>&</p>
              <div className="flex flex-col justify-center items-center">
                <img src="/images/games/39.png" className="h-[80px]" />
                <p>Violet</p>
              </div>
            </Link>
          </div>
          <Link
            href={`/dex/LZA/${pageType}`}
            className="flex flex-col col-span-1 justify-center items-center w-full bg-detail-container-base rounded-xl px-[8px] pt-[12px]"
          >
            <img src="/images/games/40.png" className="h-[80px]" />
            <p>Legends: Z-A</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

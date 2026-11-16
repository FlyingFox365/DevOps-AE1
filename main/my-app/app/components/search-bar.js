/* D9D9D9 */

import Image from "next/image";
import { useTheme } from "./theme-provider";

export default function Searchbar() {
      const { theme } = useTheme();

      return (
            <div className="rounded-full bg-[#D9D9D] overflow-hidden relative w-[350px] h-[35px] border border-black dark:border-white">
                  <Image
                        src={theme === "dark"
                        ? "/ui-buttons/dark-searchbar-background.png"
                        : "/ui-buttons/searchbar-background.png"}
                        alt="DishIT Logo"
                        fill
                        className="absolute"
                  />
                  {/* Turn this into a button to initiate the search */}
                  <Image
                        src="/ui-buttons/search-button-icon.png"
                        alt="Magnifying Glass Button"
                        width={35}
                        height={35}
                        priority
                        className="absolute right-0 animate-icon-bounce"
                  />

                  <input 
                  type="text" 
                  placeholder="Find Your Next Meal" 
                  className="absolute pl-2  top-1/2 -translate-y-1/2 bg-transparent border-none focus:outline-none w-full pr-[35px] text-white">
                        {/* Read/Write to this textbox to search */}
                  </input>
                  
            </div>     
      );
}
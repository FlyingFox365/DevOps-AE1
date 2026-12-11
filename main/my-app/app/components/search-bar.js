"use client"
import Image from "next/image";
import { useTheme } from "./theme-provider";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Searchbar() {
      const { theme } = useTheme();
      const [searchString, setSearchString] = useState("");
      const router = useRouter();

      return (
            <div className="rounded-full bg-[#D9D9D9] overflow-hidden relative w-[350px] h-[35px] border border-black dark:border-white">
                  <Image
                        src={theme === "dark"
                        ? "/ui-buttons/dark-searchbar-background.png"
                        : "/ui-buttons/searchbar-background.png"}
                        alt="DishIT Logo"
                        fill
                        className="absolute"
                  />
                  <button
                        onClick={() => router.push(`/recipe-search/${encodeURIComponent(searchString)}`)}
                        className="">
                        <Image
                              src="/ui-buttons/search-button-icon.png"
                              alt="Magnifying Glass Button"
                              width={35}
                              height={35}
                              priority
                              className="absolute right-0 top-0 z-100"
                        />
                  </button>

                  <input 
                  type="text" 
                  placeholder="Find Your Next Meal" 
                  className="absolute pl-2  top-1/2 -translate-y-1/2 bg-transparent border-none focus:outline-none w-full pr-[35px] text-white"
                  onChange={(e) => setSearchString(e.target.value)}>
                  </input>
                  
            </div>     
      );
}
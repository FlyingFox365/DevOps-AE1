"use client";

import Image from "next/image";
import Searchbar from "./search-bar";
import ProfileMenu from "./profile-menu";
import { useState } from "react";

export default function Header() {
const [profileMenuState, setProfileMenuState] = useState(false);

return (
      <header className="fixed top-0 left-0 z-50 w-screen bg-[#CCCCFF]">
            <div className="grid grid-cols-3 items-center w-full px-4 py-4">

            <div className="flex justify-start">
                  <a
                        href="/"
                        className="flex items-center gap-2 font-jua text-white text-4xl animate-icon-bounce"
                  >
                        <Image
                        src="/dish-icons/light-dish-icon.png"
                        alt="DishIT Logo"
                        width={100}
                        height={100}
                        priority
                        />

                        <span>DishIT!</span>
                  </a>
            </div>

            <div className="flex justify-center">
                  <Searchbar />
            </div>

            <div className="flex items-center justify-end gap-6 animate-icon-bounce">

                  <button type="button"
                  className="flex h-[50px] w-[50px] items-center justify-center p-0"
                  >
                        <Image
                        src="/ui-buttons/light-to-dark.png"
                        alt="Light/Dark Mode Filter Button"
                        width={50}
                        height={50}
                        priority
                        />
                  </button>

                  <div className="relative animate-icon-bounce">
                        <button
                        type="button"
                        className="flex h-[50px] w-[50px] items-center justify-center p-0"
                        onClick={() =>
                              setProfileMenuState(!profileMenuState)
                        }
                        >
                        <Image
                              src="/ui-buttons/profile-icon.png"
                              alt="Guest Profile Icon"
                              width={50}
                              height={50}
                        />
                        </button>

                        <ProfileMenu isOpen={profileMenuState} />
                  </div>

            </div>

            </div>
      </header>
);
}
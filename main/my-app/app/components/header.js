"use client";

import Link from "next/link";
import Image from "next/image";
import Searchbar from "./search-bar";
import ProfileMenu from "./profile-menu";
import { useState, useEffect } from "react";
import { signOut, useSession } from "next-auth/react";
import { useTheme } from "./theme-provider";

export default function Header() {
const [profilePicture, setProfilePicture] = useState(null);
const [profileMenuState, setProfileMenuState] = useState(false);
const [darkModeColorChange, setDarkModeColorChange] = useState(false);
const [profileColorChange, setProfileColorChange] = useState(false);
const [dishColorChange, setDishColorChange] = useState(false);
const { data: session, status } = useSession();
const isLoggedIn = !!session;
const { theme, toggleTheme } = useTheme();

const email = session?.user?.email;

useEffect(() => {
      if (!email) {
            setProfilePicture(null);
            return;
      }

      let cancelled = false;

      async function getProfilePicture() {
            try {
                  setProfilePicture(null);

                  const response = await fetch(`/api/getProfilePic?email=${encodeURIComponent(email)}`);

                  if (!response.ok) {
                        throw new Error("Failed to retrive profile picture");
                  }

                  const data = await response.json();

                  console.log("Profile picture response:", {
                        status: response.status,
                        hasImage: !!data.image,
                        imageStart: typeof data.image === "string"
                              ? data.image.slice(0, 40)
                              : null
                        });

                  if (!cancelled) {
                        setProfilePicture(data.image);
                  }
            } catch (err) {
                  console.error("Failed to retrive profile picture:", err);

                  if (!cancelled) {
                        setProfilePicture(null);
                  }
            }

      }
      getProfilePicture();

      return () => {
            cancelled = true;
      }
}, [email])


return (
      
      <header className="sticky top-0 w-full z-50 isolate bg-[#CCCCFF] dark:bg-[#37305C]
            after:content-[''] after:absolute after:bg-white
            after:bottom-0 after:left-[40px] after:right-[40px] after:h-[2px] after:z-0">

            <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 items-center w-full px-4 py-4">

            <div className="flex justify-start">
                  <Link
                        href="/"
                        className="flex items-center gap-2 font-jua text-white text-4xl animate-icon-bounce"
                  >
                        <button
                        type="button"
                        className={` rounded-lg border-2 "border-[#CCCCFF] dark:border-[#37305C]
                        ${dishColorChange ? "border-[#D9D9D9]" : "border-[#CCCCFF] dark:border-[#37305C]"}`}
                        onClick={() => {
                              setDishColorChange(!dishColorChange);
                              setDishColorChange(true);
                              setTimeout(() => setDishColorChange(false), 150);
                        }}>
                              <Image
                              src={theme === "dark"
                              ? "/dish-icons/dark-dish-icon.png"
                              : "/dish-icons/light-dish-icon.png"}
                              alt="DishIT Logo"
                              width={100}
                              height={100}
                              priority
                              />
                              <span>DishIT!</span>
                        </button>
                  </Link>
            </div>

            <div className="col-span-2 flex justify-center relative z-0 md:col-span-1">
                  <Searchbar />
            </div>

            <div className="col-start-2 row-start-1 flex items-center justify-end gap-6 animate-icon-bounce md:col-auto md:row-auto">

                  <button type="button"
                  className={`flex h-[50px] w-[50px] items-center justify-center p-0
                        ${darkModeColorChange ? "border-2 border-[#D9D9D9] rounded-lg" : "border-none"}`}
                        onClick={() => {
                              setDarkModeColorChange(!darkModeColorChange);
                              setDarkModeColorChange(true);
                              setTimeout(() => setDarkModeColorChange(false), 150);
                              toggleTheme()
                        }}
                  >
                        <Image
                        src={theme === "dark"
                        ? "/ui-buttons/dark-to-light2.png"
                        : "/ui-buttons/light-to-dark2.svg"}
                        alt="Light/Dark Mode Filter Button"
                        width={50}
                        height={50}
                        priority
                        />
                  </button>

                  <div className="relative animate-icon-bounce">
                        <button
                        type="button"
                        className={`flex h-[50px] w-[50px] items-center justify-center p-0 rounded-full
                              ${profileColorChange ? "border-2 border-[#D9D9D9] rounded-lg" : "border-none"}`}
                        onClick={() => {
                              setProfileMenuState(!profileMenuState);
                              setProfileColorChange(true);
                              setTimeout(() => setProfileColorChange(false), 150);
                        }}
                  >
                        <Image
                              src={
                                    isLoggedIn && profilePicture ? profilePicture : "/ui-buttons/profile-icon.png"
                              }
                              alt="Profile Icon"
                              width={50}
                              height={50}
                              className="w-[50px] h-[50px] rounded-full object-cover"
                              unoptimized
                        />
                        </button>

                        {isLoggedIn && (
                              <p className="text-white font-bold absolute -translate-x-1/5">
                                    {session.user.username}
                              </p>
                        )}
                        {!isLoggedIn && (
                              <p className="text-white absolute -translate-x-1/5 -translate-y-3 md:translate-y-0">
                                    Guest Account
                              </p>
                        )}

                        <ProfileMenu isOpen={profileMenuState} />
                  </div>

            </div>

            </div>
      </header>
);
}
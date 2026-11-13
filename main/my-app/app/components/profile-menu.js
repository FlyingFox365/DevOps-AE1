"use client";
import Image from "next/image";
import { useState } from "react";
import loggedIn from "../global-variables";

export default function ProfileMenu({ isOpen }) {
      const [profileColorChange, setProfileColorChange] = useState(false);
      const [settingsColorChange, setSettingsColorChange] = useState(false);
      const [logoutColorChange, setLogoutColorChange] = useState(false);
      if (!loggedIn) {
            return (
            <div className="absolute w-[50px] h-[50px]">
                              <div
                                    id="menu"
                                    className={`
                                    absolute left-1/2 -translate-x-1/2 z-50 w-max px-1
                                    bg-[#CCCCFF] rounded-lg
                                    origin-top transition-all duration-250 ease-out
                                    ${
                                          isOpen
                                                ? "opacity-100 scale-100"
                                                : "opacity-0 scale-75 pointer-events-none"
                                    }
                                    `}
                                    >
                                    <ul className="flex flex-col items-center space-y-4 py-4">

                                          <button
                                                className={`border-2 border-[#CCCCFF] rounded-lg
                                                ${profileColorChange ? " border-[#D9D9D9] " : "border-[#CCCCFF]"}`}
                                                onClick={() => {
                                                      setProfileColorChange(!profileColorChange);
                                                      setProfileColorChange(true);
                                                      setTimeout(() => setProfileColorChange(false), 150);
                                                }}>
                                                <li><a href="/edit-profile" className="flex flex-col items-center text-white">
                                                <Image
                                                src="/ui-buttons/manage-profile.png"
                                                alt="Manage Profile Icon"
                                                width={30}
                                                height={30}
                                                className="object-contain"
                                                />
                                                Log-In
                                                </a></li>
                                          </button>
                                          
                                          <button
                                                className={`border-2 border-[#CCCCFF] rounded-lg
                                                ${settingsColorChange ? " border-[#D9D9D9] " : "border-[#CCCCFF]"}`}
                                                onClick={() => {
                                                      setSettingsColorChange(!settingsColorChange);
                                                      setSettingsColorChange(true);
                                                      setTimeout(() => setSettingsColorChange(false), 150);
                                                }}>
                                                <li><a href="/settings" className="flex flex-col items-center text-white">
                                                <Image
                                                src="/ui-buttons/settings.png"
                                                alt="Settings Icon"
                                                width={30}
                                                height={30}
                                                className="object-contain"
                                                />
                                                Settings
                                                </a></li>
                                          </button>
                                    </ul>
                              </div>
                  </div>  
      );
      }
      else {
            return (
            <div className="absolute w-[50px] h-[50px]">
                              <div
                                    id="menu"
                                    className={`
                                    absolute left-1/2 -translate-x-1/2 z-50 w-max px-1
                                    bg-[#CCCCFF] rounded-lg
                                    origin-top transition-all duration-250 ease-out
                                    ${
                                          isOpen
                                                ? "opacity-100 scale-100"
                                                : "opacity-0 scale-75 pointer-events-none"
                                    }
                                    `}
                                    >
                                    <ul className="flex flex-col items-center space-y-4 py-4">

                                          <button
                                                className={`border-2 border-[#CCCCFF] rounded-lg
                                                ${profileColorChange ? " border-[#D9D9D9] " : "border-[#CCCCFF]"}`}
                                                onClick={() => {
                                                      setProfileColorChange(!profileColorChange);
                                                      setProfileColorChange(true);
                                                      setTimeout(() => setProfileColorChange(false), 150);
                                                }}>
                                                <li><a href="/edit-profile" className="flex flex-col items-center text-white">
                                                <Image
                                                src="/ui-buttons/manage-profile.png"
                                                alt="Manage Profile Icon"
                                                width={30}
                                                height={30}
                                                className="object-contain"
                                                />
                                                Profile
                                                </a></li>
                                          </button>

                                          <button
                                                className={`border-2 border-[#CCCCFF] rounded-lg
                                                ${profileColorChange ? " border-[#D9D9D9] " : "border-[#CCCCFF]"}`}
                                                onClick={() => {
                                                      setProfileColorChange(!profileColorChange);
                                                      setProfileColorChange(true);
                                                      setTimeout(() => setProfileColorChange(false), 150);
                                                }}>
                                                <li><a href="/my-recipes" className="flex flex-col items-center text-white">
                                                <Image
                                                src="/ui-buttons/recipe-icon.png"
                                                alt="My Recipes Icon"
                                                width={30}
                                                height={30}
                                                className="object-contain"
                                                />
                                                My Recipes
                                                </a></li>
                                          </button>
                                          
                                          <button
                                                className={`border-2 border-[#CCCCFF] rounded-lg
                                                ${settingsColorChange ? " border-[#D9D9D9] " : "border-[#CCCCFF]"}`}
                                                onClick={() => {
                                                      setSettingsColorChange(!settingsColorChange);
                                                      setSettingsColorChange(true);
                                                      setTimeout(() => setSettingsColorChange(false), 150);
                                                }}>
                                                <li><a href="/" className="flex flex-col items-center text-white">
                                                <Image
                                                src="/ui-buttons/settings.png"
                                                alt="Settings Icon"
                                                width={30}
                                                height={30}
                                                className="object-contain"
                                                />
                                                Settings
                                                </a></li>
                                          </button>

                                          <button
                                                className={`border-2 border-[#CCCCFF] rounded-lg
                                                ${logoutColorChange ? " border-[#D9D9D9] " : "border-[#CCCCFF]"}`}
                                                onClick={() => {
                                                      setLogoutColorChange(!logoutColorChange);
                                                      setLogoutColorChange(true);
                                                      setTimeout(() => setLogoutColorChange(false), 150);
                                                }}>
                                                <li><a href="/guest-only-pages/signIn-page" className="flex flex-col items-center text-white">
                                                <Image
                                                src="/ui-buttons/logout.png"
                                                alt="Logout Icon"
                                                width={30}
                                                height={30}
                                                className="object-contain"
                                                />
                                                Log-In
                                                </a></li>
                                          </button>
                                    </ul>
                              </div>
                  </div>  
      );

      }
      
}
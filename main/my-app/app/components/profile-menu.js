"use client";
import Image from "next/image";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";

export default function ProfileMenu({ isOpen }) {
      const [profileColorChange, setProfileColorChange] = useState(false);
      const [recipeColorChange, setRecipeColorChange] = useState(false);
      const [bookMarkColorChange, setBookmarkChange] = useState(false);
      const [settingsColorChange, setSettingsColorChange] = useState(false);
      const [logoutColorChange, setLogoutColorChange] = useState(false);
      const [loginColorChange, setLoginColorChange] = useState(false);
      const { data: session, status } = useSession();
      const isLoggedIn = !!session;

      return (
            <div className="absolute top-full left-1/2 -translate-x-1/2">
                              <div
                                    id="menu"
                                    className={`
                                    absolute top-0 left-1/2 -translate-x-1/2 z-50 w-max px-1
                                    bg-[#CCCCFF] rounded-lg
                                    origin-top transition-all duration-250 ease-out
                                    dark:bg-[#37305C]
                                    border-white border-1
                                    ${
                                          isOpen
                                                ? "opacity-100 scale-100"
                                                : "opacity-0 scale-75 pointer-events-none"
                                    }
                                    `}
                                    >
                                    <ul className="flex flex-col items-center space-y-4 py-4">
                                          {isLoggedIn && (
                                                <button
                                                      className={`border-2 border-[#CCCCFF] dark:border-[#37305C] rounded-lg
                                                      ${profileColorChange ? "border-[#D9D9D9] dark:border-[#D9D9D9]" : "border-[#CCCCFF] dark:border-[#37305C]"}`}
                                                      onClick={() => {
                                                            setProfileColorChange(!profileColorChange);
                                                            setProfileColorChange(true);
                                                            setTimeout(() => setProfileColorChange(false), 150);
                                                            window.location.href = "/signed-in-only-pages/edit-profile";
                                                      }}>
                                                      <li><div className="flex flex-col items-center text-white">
                                                      <Image
                                                      src="/ui-buttons/manage-profile.png"
                                                      alt="Manage Profile Icon"
                                                      width={30}
                                                      height={30}
                                                      className="object-contain"
                                                      />
                                                      Profile
                                                      </div></li>
                                                </button>
                                          )}
                                          {isLoggedIn && (
                                                <button
                                                      className={`border-2 border-[#CCCCFF] dark:border-[#37305C] rounded-lg
                                                      ${recipeColorChange ? "border-[#D9D9D9] dark:border-[#D9D9D9]" : "border-[#CCCCFF] dark:border-[#37305C]"}`}
                                                      onClick={() => {
                                                            setRecipeColorChange(!recipeColorChange);
                                                            setRecipeColorChange(true);
                                                            setTimeout(() => setRecipeColorChange(false), 150);
                                                            window.location.href = "/signed-in-only-pages/my-recipes";
                                                      }}>
                                                      <li>
                                                            <div className="flex flex-col items-center text-white">
                                                                  <Image
                                                                  src="/ui-buttons/recipe-icon.png"
                                                                  alt="My Recipes Icon"
                                                                  width={30}
                                                                  height={30}
                                                                  />
                                                                  My Recipes
                                                            </div>
                                                </li>
                                                </button>
                                          )}

                                          {isLoggedIn && (
                                                <button
                                                      className={`border-2 border-[#CCCCFF] dark:border-[#37305C] rounded-lg
                                                      ${bookMarkColorChange ? "border-[#D9D9D9] dark:border-[#D9D9D9]" : "border-[#CCCCFF] dark:border-[#37305C]"}`}
                                                      onClick={() => {
                                                            setBookmarkChange(!bookMarkColorChange);
                                                            setBookmarkChange(true);
                                                            setTimeout(() => setBookmarkChange(false), 150);
                                                            window.location.href = "/signed-in-only-pages/my-fav-recipes";
                                                      }}>
                                                      <li>
                                                            <div className="flex flex-col items-center text-white">
                                                                  <Image
                                                                  src="/ui-buttons/bookmark-heart.png"
                                                                  alt="Bookmark Heart Icon"
                                                                  width={30}
                                                                  height={30}
                                                                  />
                                                                  Likes and Favs
                                                            </div>
                                                </li>
                                                </button>
                                          )}
                                          
                                          
                                          <button
                                                className={`border-2 border-[#CCCCFF] dark:border-[#37305C] rounded-lg
                                                ${settingsColorChange ? "border-[#D9D9D9] dark:border-[#D9D9D9]" : "border-[#CCCCFF] dark:border-[#37305C]"}`}
                                                onClick={() => {
                                                      setSettingsColorChange(!settingsColorChange);
                                                      setSettingsColorChange(true);
                                                      setTimeout(() => setSettingsColorChange(false), 150);
                                                }}>
                                                <li><a href="/settings-page" className="flex flex-col items-center text-white">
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
                                          {!isLoggedIn && (
                                                <button
                                                className={`border-2 border-[#CCCCFF] dark:border-[#37305C] rounded-lg
                                                ${loginColorChange ? "border-[#D9D9D9] dark:border-[#D9D9D9]" : "border-[#CCCCFF] dark:border-[#37305C]"}`}
                                                onClick={() => {
                                                      setLoginColorChange(!loginColorChange);
                                                      setLoginColorChange(true);
                                                      setTimeout(() => setLoginColorChange(false), 150);
                                                      window.location.href = "/guest-only-pages/signIn-page";
                                                }}
                                                >
                                                <li>
                                                      <div className="flex flex-col items-center text-white">
                                                            <Image
                                                            src="/ui-buttons/login.png"
                                                            alt="Login Icon"
                                                            width={30}
                                                            height={30}
                                                            />
                                                            Log-In
                                                      </div>
                                                </li>
                                                </button>
                                          )}

                                          {isLoggedIn && (
                                                <button
                                                className={`border-2 border-[#CCCCFF] dark:border-[#37305C] rounded-lg
                                                ${logoutColorChange ? "border-[#D9D9D9] dark:border-[#D9D9D9]" : "border-[#CCCCFF] dark:border-[#37305C]"}`}
                                                onClick={() => {
                                                      setLogoutColorChange(!logoutColorChange);
                                                      setLogoutColorChange(true);
                                                      setTimeout(() => setLogoutColorChange(false), 150);
                                                      signOut({ redirectTo: "/" })}
                                                }>
                                                <li>
                                                      <div className="flex flex-col items-center text-white">
                                                            <Image
                                                            src="/ui-buttons/logout.png"
                                                            alt="Logout Icon"
                                                            width={30}
                                                            height={30}
                                                            />
                                                            Log-Out
                                                      </div>
                                                </li>
                                                </button>
                                          )}
                                    </ul>
                              </div>
                  </div>  
      )
}
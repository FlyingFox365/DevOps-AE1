"use client";
import Image from "next/image";
import { useState } from "react";

export default function ProfileMenu() {
      const [profileMenuState, setProfileMenuState] = useState(false);
      return (
            <div className="relative w-[100px] h-[100px]">
                        <button id="Toggle Profile Menu" 
                        className="relative w-[100px] h-[100px]"
                        onClick={() => setProfileMenuState(!profileMenuState)}>
                              <Image
                              src="/ui-buttons/profile-icon.png"
                              alt="Guest Profile Icon"
                              fill
                              
                              />
                        </button>

                        {profileMenuState && (
                              <div
                                    id="menu"
                                    className="absolute top-full left-0 z-50 w-full bg-[#CCCCFF]">
                                    <ul className="flex flex-col items-center space-y-4 py-4">
                                          <li><a href="/" className="flex flex-col items-center text-white">
                                          <Image
                                          src="/ui-buttons/manage-profile.png"
                                          alt="Manage Profile Icon"
                                          width={30}
                                          height={30}
                                          className="object-contain"
                                          />
                                          Profile
                                          </a></li>
                                          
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

                                          <li><a href="/" className="flex flex-col items-center text-white">
                                          <Image
                                          src="/ui-buttons/logout.png"
                                          alt="Logout Icon"
                                          width={30}
                                          height={30}
                                          className="object-contain"
                                          />
                                          Logout
                                          </a></li>
                                    </ul>
                              </div>
                        )}
                  </div>  
      );
}
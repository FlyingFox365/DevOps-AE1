"use client";
import Image from "next/image";
import { useState } from "react";

export default function ProfileMenu({ isOpen }) {
      return (
            <div className="absolute w-[50px] h-[50px]">
                              <div
                                    id="menu"
                                    className={`
                                    absolute left-1/2 -translate-x-1/2 z-50 w-max px-1
                                    bg-[#CCCCFF] border border-black rounded-lg
                                    origin-top transition-all duration-250 ease-out
                                    ${
                                          isOpen
                                                ? "opacity-100 scale-100"
                                                : "opacity-0 scale-75 pointer-events-none"
                                    }
                                    `}>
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
                  </div>  
      );
}
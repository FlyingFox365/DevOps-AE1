"use client";

import { use } from "react";
import { useAccessibility } from "../components/accessibility-provider";
import { signOut } from "next-auth/react";
export default function Settings() {
      const { fontScale, setFontScale } = useAccessibility();
      const { reduceMotion, toggleReducedMotion } = useAccessibility();
      return (
            <div className="items-center justify-center flex-col bg-[#D9D9D9] dark:bg-[#121212] p-10">
            
                        <div className="rounded-xl bg-[#CCCCFF] dark:bg-[#37305C] text-center h-full flex border-2 border-white">
            
                        <div className="flex flex-1 flex-col items-center text-center">
            
                              <div className="py-3">
                                    <p className="text-[37px] text-black dark:text-white">
                                    Settings
                                    </p>
            
                              </div>
            
                              <div className="flex flex-col justify-center items-center py-1 px-6">

                                    <p className="text-[25px] text-black dark:text-white py-3 font-bold">
                                          Accessibility
                                    </p>

                                    <div className="flex flex-row items-center justify-center gap-10 py-2">

                                          <div className="flex flex-col items-center justify-center">

                                                <p className="text-[15px] text-black dark:text-white py-3">
                                                UI Scale
                                                </p>

                                                <input
                                                      type="number"
                                                      min="0.5"
                                                      max="2"
                                                      step="0.25"
                                                      className="text-black dark:text-white"
                                                      value={fontScale}
                                                      onChange={(e) => setFontScale(Number(e.target.value))}
                                                      
                                                />

                                          </div>

                                          <div className="flex flex-col items-center justify-center">

                                                <p className="text-[15px] text-black dark:text-white py-3">
                                                Reduce Motion
                                                </p>

                                                <input
                                                type="checkbox"
                                                className="w-5 h-5 cursor-pointer"
                                                checked={reduceMotion}
                                                onChange={toggleReducedMotion}
                                                />

                                          </div>

                                    </div>

                                    </div>
            
                              <div className="flex flex-col justify-center items-center py-1">
                                    <p className="text-[25px] text-black dark:text-white py-3 font-bold">
                                    Cookies
                                    </p>
            
                                    <button
                                          type="button"
                                          className="cursor-pointer bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] px-6 py-2 rounded-lg"
                                          onClick={() => signOut({ callbackUrl: '/' })}
                                          >
                                          Clear Cookies
                                    </button>
                                    <p className="text-[8.5px] text-[#E65021] py-3">
                                          This includes your session which is keeping you logged in.
                                    </p>
                              </div>
            
                              
            
                        </div>
            
                        </div>
                  </div>
      );
}
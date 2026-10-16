import Image from "next/image";
import Searchbar from "./search-bar";

export default function Header() {
      return (
            <header className="sticky top-0 w-full bg-[#CCCCFF] border border-black">
                  <div className="flex items-center justify-between py-4 px-4">
                        <div className="flex items-center gap-2 font-jua text-white text-4xl">
                              <ul>
                               {/* PUT LINK TO HOMEPAGE HERE */}
                              <Image
                                    src="/dish-icons/light-dish-icon.png"
                                    alt="DishIT Logo"
                                    width={100}
                                    height={100}
                                    priority
                              />
                              <p>DishIT!</p>
                              </ul>
                        </div>
                        <div className="absolute left-1/2 -translate-x-1/2 text-white">
                              <Searchbar />
                        </div>
                  </div>
            </header>
      );
}
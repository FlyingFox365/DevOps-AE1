import Image from "next/image";
import Searchbar from "./search-bar";
import ProfileMenu  from "./profile-menu";

export default function Header() {
      return (
            <header className="fixed top-0 w-full bg-[#CCCCFF]">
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
                        <div className="absolute right-50">
                              <Image
                                    src="/ui-buttons/light-dark-mode.png"
                                    alt="Light/Dark Mode Filter Button"
                                    width={50}
                                    height={50}
                                    priority
                              />
                        </div>
                        <div className="absolute right-4">
                              <ProfileMenu />
                        </div>
                  </div>
            </header>
      );
}
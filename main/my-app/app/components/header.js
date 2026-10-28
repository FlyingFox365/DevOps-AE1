"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Header() {
      const pathname = usePathname();
      if (
            pathname === "/guest-only-pages/login-page"
            ){
            return null;
            }

      return (
      <header className="sticky w-full bg-[#CCCCFF]">
            <div className="flex justify-center font-jua text-white py-4 pl-4 justify-start text-4xl">
                  <Image
                  src="/dish-icons/light-dish-icon.png"
                  alt="DishIT Logo"
                  width={100}
                  height={100}
                  priority
                  />
                  <p>
                  DishIT!
                  </p>
            </div>
            
      </header>
      );
}
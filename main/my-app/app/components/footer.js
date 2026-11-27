import Image from "next/image";
import Searchbar from "./search-bar";


export default function Footer() {
      return (
            <footer className="w-full bg-[#CCCCFF] dark:bg-[#37305C] py-3 px-3 mt-auto relative
                  before:content-[''] before:absolute before:bg-white
                  before:top-0 before:left-[40px] before:right-[40px] before:h-[2px]">
                  <div className="center text-white bg-[#CCCCFF] dark:bg-[#37305C] flex items-center h-16 justify-between width-full pl-4 pr-4">
                        <div>
                              <p>About Us</p>
                              <p>Registered Business Address</p>
                              <p>Phone Number</p>
                        </div>
                        <p className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap">© 2023 DishIT. All rights reserved.</p>
                        <div>
                              <p>Reduce Motion</p>
                              <p>(Add on/off slider here for animations)</p>
                        </div>
                  </div>
            </footer>
      );
}
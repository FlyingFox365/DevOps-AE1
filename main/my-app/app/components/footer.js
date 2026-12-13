import Image from "next/image";
import Searchbar from "./search-bar";


export default function Footer() {
      return (
            <footer className="w-full bg-[#CCCCFF] dark:bg-[#37305C] py-3 px-3 mt-auto relative
                  before:content-[''] before:absolute before:bg-white
                  before:top-0 before:left-[40px] before:right-[40px] before:h-[2px]">
                  <div className="center text-white bg-[#CCCCFF] dark:bg-[#37305C] flex flex-col md:flex-row items-center justify-between width-full md:pl-4 pr-4 gap-2 md:gap-0 md:h-16 -ml-8 md:ml-0">
                        <div className="-ml-8 md:ml-0">
                              <p className="text-black dark:text-white">Contact Us:</p>
                              <p className="text-black dark:text-white">DishIT, Fake Street SO*****</p>
                              <p className="text-black dark:text-white">+44*********</p>
                        </div>
                        <p className="md:absolute md:left-1/2 md:-translate-x-1/2 whitespace-nowrap text-black dark:text-white">© 2023 DishIT. All rights reserved.</p>
                        <div>
                              <p className="text-black dark:text-white">Find Us On Socials:</p>
                              <p className="text-black dark:text-white">dishofficialit@instagram.com</p>
                              <p className="text-black dark:text-white">dishcookingtutorials@youtube.com</p>
                        </div>
                  </div>
            </footer>
      );
}
import Image from "next/image";
import Searchbar from "./search-bar";


export default function Footer() {
      return (
            <footer className="w-full bg-[#CCCCFF] dark:bg-[#37305C] py-3 px-3 mt-auto relative
                  before:content-[''] before:absolute before:bg-white
                  before:top-0 before:left-[40px] before:right-[40px] before:h-[2px]">
                  <div className="center text-white bg-[#CCCCFF] dark:bg-[#37305C] flex items-center h-16 justify-between width-full pl-4 pr-4">
                        <div>
                              <p>Contact Us:</p>
                              <p>DishIT, Fake Street SO*****</p>
                              <p>+44*********</p>
                        </div>
                        <p className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap">© 2023 DishIT. All rights reserved.</p>
                        <div>
                              <p>Find Us On Socials:</p>
                              <p>dishofficialit@instagram.com</p>
                              <p>dishcookingtutorials@youtube.com</p>
                        </div>
                  </div>
            </footer>
      );
}
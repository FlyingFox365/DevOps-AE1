import Image from "next/image";

export default function ProfileMenu() {
      return (
            <div className="relative w-[100px] h-[100px]">
                  <Image
                        src="/ui-buttons/profile-icon.png"
                        alt="Guest Profile Icon"
                        fill
                        className="absolute"
                  />
                  
            </div>     
      );
}
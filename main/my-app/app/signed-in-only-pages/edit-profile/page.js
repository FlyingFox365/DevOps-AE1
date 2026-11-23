import { auth } from "@/auth";
import Image from "next/image";
export default async function editProfile() {
      const session = await auth();

      if (!session) {
            return <h1>You are not logged in!</h1>;
      }

      function upperCaseFirstLetter(string) {
            return string.charAt(0).toUpperCase() + string.slice(1);
      }

      return (
            <div className="items-center justify-center flex-col bg-[#D9D9D9] dark:bg-[#121212] p-10">

                  <div className="rounded-xl bg-[#CCCCFF] dark:bg-[#37305C] text-center h-full flex  border-2 border-white">

                        <div className="relative w-1/3 aspect-square flex flex-col items-center justify-center">
                              
                              <Image
                                    src="/ui-buttons/profile-icon.png"
                                    alt="Manage Profile Icon"
                                    width={300}
                                    height={300}
                                    className="object-contain left-30 h-full w-auto"
                              />

                              <button 
                                    type="button" 
                                    className="cursor-pointer border-0 bg-[#7E7AE6] text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6] object-contain left-30 absolute bottom-5 px-10 py-3"
                                    >
                                    Change
                              </button>

                        </div>

                        <div className="flex flex-1 flex-col items-center text-center">

                              <div className="py-3">
                              
                                    <p className="text-[37px] text-white">
                                    Edit Profile 
                                    </p>

                                    <p className="text-[15.5px] text-white">
                                          {upperCaseFirstLetter(session.user.role)} Level Account
                                    </p>

                              </div>

                                    <div className="flex flex-col justify-center items-center py-1">
                                          <p className="text-[25px] text-white py-3">
                                                Email
                                          </p>
                                          <input
                                          type="text"
                                          placeholder={session.user.email}
                                          className="border border-gray-400 rounded-lg p-2 text-red bg-[#F2F2F2] dark:bg-[#7E7AE6] text-black dark:text-white border border-gray-400 rounded-lg p-2"
                                          defaultValue={session.user.email}
                                          readOnly
                                          />
                                          <button 
                                                type="button" 
                                                className="cursor-pointer border-0 bg-[#E65021] p-3 text-white hover:bg-[#BF360C] dark:border-[#7E7AE6] w-fit px-2 py-1"
                                                >
                                                Locked
                                          </button>
                                    </div>

                                    <div className="flex flex-col justify-center items-center py-1">
                                          <p className="text-[25px] text-white py-3">
                                                Display Name
                                          </p>
                                          <input
                                          type="text"
                                          placeholder={session.user.username}
                                          className="border border-gray-400 rounded-lg p-2 bg-[#F2F2F2] dark:bg-[#7E7AE6] text-black dark:text-white border border-gray-400 rounded-lg p-2"
                                          defaultValue={session.user.username}
                                          />
                                          <button 
                                                type="button" 
                                                className="cursor-pointer border-0 bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6] w-fit px-2 py-1"
                                                >
                                                Change
                                          </button>
                                    </div>

                                    <div className="flex flex-col justify-center items-center py-1">
                                          <p className="text-[25px] text-white py-3">
                                                Default Theme
                                          </p>
                                          <select name="Theme" id="theme" className="bg-[#F2F2F2] dark:bg-[#7E7AE6] text-black dark:text-white border border-gray-400 rounded-lg p-2">
                                                <option value="{session.user.theme}">{upperCaseFirstLetter(session.user.theme)}</option>
                                                <option value={session.user.theme === "dark" ? "dark" : "light"}>
                                                {session.user.theme === "dark" ? "Light" : "Dark"}
                                                </option>
                                                <option value="default">System Default</option>
                                          </select>

                                          <button 
                                                type="button" 
                                                className="cursor-pointer border-0 bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6] w-fit px-2 py-1"
                                                >
                                                Change
                                          </button>
                                    </div>

                                    <div className="flex flex-col justify-center items-center py-1">
                                          <p className="text-[15.5px] text-[#E65021] py-3">
                                                Changes Will Be Applied Next Time You Log In
                                          </p>
                                    </div>

                        </div>

                  </div>
            </div>
      );
}
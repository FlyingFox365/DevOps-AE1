import { auth } from "@/auth";
import Image from "next/image";
export default async function editProfile() {
      const session = await auth();

      if (!session) {
            return <h1>You are not logged in!</h1>;
      }
      return (
            <div className="items-center justify-center flex-col bg-[#D9D9D9] dark:bg-[#121212] p-2">

                  <div className="rounded-xl bg-[#CCCCFF] dark:bg-[#37305C] text-center h-full">

                        <Image
                        src="/ui-buttons/profile-icon.png"
                        alt="Manage Profile Icon"
                        width={300}
                        height={300}
                        className="object-contain absolute left-30"
                        />

                        <h2>Edit Profile</h2>

                              <div>
                                    <p>Email</p>
                                    <input
                                    type="text"
                                    placeholder={session.user.email}
                                    className="border border-gray-400 rounded-lg p-2"
                                    text={session.user.email}
                                    />
                              </div>

                              <div>
                                    <p>Username</p>
                                    <input
                                    type="text"
                                    placeholder={session.user.username}
                                    className="border border-gray-400 rounded-lg p-2"
                                    text={session.user.username}
                                    />
                                    <button 
                                          type="button" 
                                          className="cursor-pointer border-0 bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]"
                                          >
                                          Save
                                    </button>
                              </div>

                        <p>Theme Preference: {session.user.theme}</p>

                        <p>Account Type: {session.user.role}</p>

                  </div>
            </div>
      );
}
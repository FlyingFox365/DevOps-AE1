"use client";

import Image from "next/image";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { signOut } from "next-auth/react";

export default function EditProfile() {
const { data: session, status } = useSession();

const [username, setUsername] = useState("");
const [theme, setTheme] = useState("light");

useEffect(() => {
      if (session?.user) {
            setUsername(session.user.username);
            setTheme(session.user.theme);
      }
}, [session]);

if (status === "loading") {
      return <p>Loading...</p>;
}

if (!session) {
      return <h1>You are not logged in!</h1>;
}

function upperCaseFirstLetter(string) {
      return string.charAt(0).toUpperCase() + string.slice(1);
}

async function updateUserInformation() {
      try {
            const response = await fetch("/api/updateUsernameThemeRole", {
            method: "POST",
            headers: {
                  "Content-Type": "application/json"
            },
            body: JSON.stringify({
                  email: session.user.email,
                  username: username,
                  theme: theme
            })
            });

            const data = await response.json();

            if (!response.ok) {
            throw new Error(data.error);
            }

            await signOut({
            redirectTo: "/guest-only-pages/signIn-page"
            });



      } catch (error) {
            console.log(error)
      }
}

return (
      <div className="flex flex-col w-full items-center justify-center bg-[#D9D9D9] dark:bg-[#121212] p-1 md:p-10">

            <div className="rounded-xl bg-[#CCCCFF] dark:bg-[#37305C] text-center h-full flex flex-col md:flex-row border-2 border-white">
            
            <div className="relative w-full md:w-1/3 flex flex-col items-center justify-center">
                  
                  <Image
                        src="/ui-buttons/profile-icon.png"
                        alt="Manage Profile Icon"
                        width={300}
                        height={300}
                        className="object-contain h-full w-auto"
                  />

                  <button
                        type="button"
                        className="cursor-pointer border-0 bg-[#7E7AE6] text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] absolute -bottom-4 md:bottom-5 px-4 py-1 md:px-10 md:py-3"
                  >
                        Change
                  </button>

            </div>

            <div className="flex flex-1 flex-col items-center text-center">

                  <div className="py-3">
                        <p className="text-[37px] text-black dark:text-white">
                        Edit Profile
                        </p>

                        <p className="text-[15.5px] text-black dark:text-white">
                        {upperCaseFirstLetter(session.user.role)} Level Account
                        </p>
                  </div>

                  <div className="flex flex-col justify-center items-center py-1">
                        <p className="text-[25px] text-black dark:text-white py-3">
                        Email
                        </p>

                        <input
                        type="text"
                        value={session.user.email}
                        readOnly
                        className="w-[95%] bg-[#F2F2F2] dark:bg-[#7E7AE6] text-black dark:text-white border border-gray-400 rounded-lg p-2"
                        />

                        <button
                        type="button"
                        className="bg-[#E65021] p-3 text-white hover:bg-[#BF360C] w-fit px-2 py-1"
                        >
                        Locked
                        </button>
                  </div>

                  <div className="flex flex-col justify-center items-center py-1">
                        <p className="text-[25px] text-black dark:text-white py-3">
                        Display Name
                        </p>

                        <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-[95%] bg-[#F2F2F2] dark:bg-[#7E7AE6] text-black dark:text-white border border-gray-400 rounded-lg p-2"
                        />
                  </div>

                  <div className="flex flex-col justify-center items-center py-1">
                        <p className="text-[25px] text-black dark:text-white py-3">
                        Default Theme
                        </p>

                        <select
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        className="bg-[#F2F2F2] dark:bg-[#7E7AE6] text-black dark:text-white border border-gray-400 rounded-lg p-2"
                        >
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                        <option value="default">System Default</option>
                        </select>
                  </div>

                  <div className="flex flex-col items-center py-3">

                        <button
                        type="button"
                        onClick={updateUserInformation}
                        className="cursor-pointer bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] px-6 py-2 rounded-lg"
                        >
                        Save Changes
                        </button>

                        <p className="text-[15.5px] text-[#E65021] py-3">
                        Applying Changes Will Require You To Log In Again
                        </p>

                  </div>

            </div>

            </div>
      </div>
);
}

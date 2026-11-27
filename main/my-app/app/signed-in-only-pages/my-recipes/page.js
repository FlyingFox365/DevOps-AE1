"use client";

import Image from "next/image";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { signOut } from "next-auth/react";

export default function MyRecipes() {
const { data: session, status } = useSession();

const [username, setUsername] = useState("");
const [theme, setTheme] = useState("light");

const [recipes, setRecipes] = useState([]);
const [recipePromiseWait, setRecipePromiseWait] = useState(true);
const [sortOrder, setSortOrder] = useState("A-Z");

useEffect(() => {
      if (session?.user) {
            setUsername(session.user.username);
            setTheme(session.user.theme);
      }
}, [session]);

useEffect(() => {
if (status !== "authenticated" || !session?.user?.email) return;

async function getRecipes() {
      try {
            const response = await fetch(
            `/api/getRecipeByEmail?email=${encodeURIComponent(session.user.email)}`
            );

            const data = await response.json();

            if (!response.ok) {
            throw new Error(data.error);
            }

            setRecipes(data.RecipeDetails);
      } catch (error) {
            console.error("Failed to retrieve recipes:", error);
      } finally {
            setRecipePromiseWait(false);
      }
}

      getRecipes();
}, [session, status]);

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
      <div className="items-center justify-center flex-col bg-[#D9D9D9] dark:bg-[#121212] p-10">

            <div className="rounded-xl bg-[#CCCCFF] dark:bg-[#37305C] text-center h-full flex-col border-2 border-white">

                  <div className="flex flex-row items-center justify-between w-full px-8 py-2">

                        <p className="text-[15.5px] text-white">
                              Upload Recipe
                        </p>

                        <p className="text-[37px] text-white">
                              My Recipes
                        </p>

                        <select
                              value={sortOrder}
                              onChange={(e) => setSortOrder(e.target.value)}
                              className="bg-[#F2F2F2] dark:bg-[#7E7AE6] text-black dark:text-white border border-gray-400 rounded-lg p-2"
                        >
                              <option value={["title", "desc"]}>A-Z</option>
                              <option value={["title", "asc"]}>Z-A</option>
                              <option value={["created_at", "desc"]}>Newest</option>
                              <option value={["created_at", "asc"]}>Oldest</option>
                        </select>

                  </div>


                  <div className="flex flex-row items-center justify-evenly w-full px-8 py-2">

                        {recipePromiseWait ? (
                              <p>Loading recipes...</p>
                        ) : recipes.length === 0 ? (
                              <p>Upload a Recipe to Get Started!</p>
                        ) : (
                              recipes.map((recipe) => (
                                    <div key={`${recipe.recipeID}-${recipe.photoID}`}>

                                    {recipe.photoID && (
                                          <Image
                                                src="/placeholder-items/pasta.png"
                                                alt="Recipe Image"
                                                width={200}
                                                height={150}
                                          />
                                    )}

                                    <p className="text-[15.5px] text-white">
                                          {recipe.recipeName}
                                    </p>

                                    </div>
                              ))
                        )}

                        </div>
                  </div>
      </div>
);
}

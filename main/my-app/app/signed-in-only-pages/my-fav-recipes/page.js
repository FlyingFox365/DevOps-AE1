"use client";

import Image from "next/image";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function MyRecipes() {
const { data: session, status } = useSession();

const [username, setUsername] = useState("");
const [theme, setTheme] = useState("light");

const [likedRecipes, setLikedRecipes] = useState([]);
const [favouriteRecipes, setfavouriteRecipes] = useState([]);
const [likedRecipePromiseWait, setLikedRecipePromiseWait] = useState(true);
const [fovouriteRecipePromiseWait, setFavouriteRecipePromiseWait] = useState(true);
const [sortOrder, setSortOrder] = useState(["title", "ASC"]);

const router = useRouter();

useEffect(() => {
      if (session?.user) {
            setUsername(session.user.username);
            setTheme(session.user.theme);
      }
}, [session]);

useEffect(() => {
if (status !== "authenticated" || !session?.user?.email) return;

// async function getRecipes() {
//       try {
//             const response = await fetch(
//             `/api/getRecipeByEmail?email=${encodeURIComponent(session.user.email)}&orderBy=${sortOrder[0]}&direction=${sortOrder[1]}`
//             );

//             const data = await response.json();

//             if (!response.ok) {
//             throw new Error(data.error);
//             }

//             setRecipes(data.RecipeDetails);
//       } catch (error) {
//             console.error("Failed to retrieve recipes:", error);
//       } finally {
//             setRecipePromiseWait(false);
//       }
// }
async function getLikedRecipes() {
      try {
            const response = await fetch(`/api/getLikesByEmail?email=${
                  encodeURIComponent(session.user.email)
            }&order=${sortOrder[0]}&direction=${sortOrder[1]}`);

            const data = await response.json();

            if (!response.ok) {
                  throw new Error(data.error);
            }

            setLikedRecipes(data.rows)
      } catch (error) {
            console.error("Failed to retrieve recipes:", error);
      } finally {
            setLikedRecipePromiseWait(false);
      }
}

async function getFavouriteRecipes() {
      try {
            const response = await fetch(`/api/getFavouritesByEmail?email=${
                  encodeURIComponent(session.user.email)
            }&order=${sortOrder[0]}&direction=${sortOrder[1]}`);

            const data = await response.json();

            if (!response.ok) {
                  throw new Error(data.error);
            }

            setfavouriteRecipes(data.rows)
      } catch (error) {
            console.error("Failed to retrieve recipes:", error);
      } finally {
            setFavouriteRecipePromiseWait(false);
      }
}

      getLikedRecipes();
      getFavouriteRecipes();
}, [session, status, sortOrder]);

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
      <div className="items-center justify-center flex-col bg-[#D9D9D9] dark:bg-[#121212] md:p-10">

            <div className="rounded-xl bg-[#CCCCFF] dark:bg-[#37305C] text-center h-full flex-col border-2 border-white">

                  <div className="flex flex-row items-center justify-between w-full md:px-8 py-2">

                        <p className="text-[25px] md:text-[37px] text-black dark:text-white ml-2 md:ml-0">
                              My Favourites
                        </p>

                        <select
                              value={`${sortOrder[0]},${sortOrder[1]}`}
                              onChange={(e) => setSortOrder(e.target.value.split(","))}
                              className="text-[12px] md:text-base bg-[#F2F2F2] dark:bg-[#7E7AE6] text-black dark:text-white border border-gray-400 rounded-lg p-2 mr-2 md:mr-0"
                        >
                              <option value={["title", "ASC"]}>A-Z</option>
                              <option value={["title", "DESC"]}>Z-A</option>
                              <option value={["created_at", "DESC"]}>Newest</option>
                              <option value={["created_at", "ASC"]}>Oldest</option>
                        </select>

                  </div>


                  <div className="flex flex-row flex-wrap items-center justify-center gap-6 w-full md:px-8 py-4">

                        {fovouriteRecipePromiseWait ? (
                              <p>Loading recipes...</p>
                        ) : favouriteRecipes.length === 0 ? (
                              <p>Upload a Recipe to Get Started!</p>
                        ) : (
                              favouriteRecipes.map((recipe) => (
                                    <div key={`${recipe.id}`} 
                                    className="aspect-square w-60 h-60 rounded-xl bg-[#D9D9D9] dark:bg-[#121212] text-center border-2 border-white p-5 flex flex-col items-center justify-between relative">
                                    {
                                    // recipe.photoID && 
                                    (
                                          <Image
                                                src="/placeholder-items/pasta.png"
                                                alt="Recipe Image"
                                                width={80}
                                                height={80}
                                          />
                                    )}

                                    <div className="flex-row absolute top-3 right-3">
                                          <Image
                                                src="/ui-buttons/like-red.png"
                                                alt="like-heart"
                                                width={20}
                                                height={20}
                                          />
                                          <p className="text-black dark:text-white">
                                                {recipe.num_likes}
                                          </p>
                                    </div>

                                    

                                    <p className="text-[15.5px] text-black dark:text-white">
                                          {recipe.title}
                                    </p>

                                    <div className="flex flex-col items-center">

                                          <button
                                                type="button"
                                                className="cursor-pointer border-0 bg-[#7E7AE6] text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] px-5 py-1"
                                                onClick={() => router.push(`/signed-in-only-pages/recipe-view/${recipe.id}`)}
                                          >
                                                View
                                          </button>

                                          <div className="py-0.5">
                                          </div>

                                          {/* <button
                                                type="button"
                                                className="cursor-pointer border-0 bg-[#7E7AE6] text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] px-5 py-1"
                                                onClick={() => router.push(`/signed-in-only-pages/recipe-edit/${recipe.id}`)}
                                          >
                                                Edit
                                          </button> */}
                                    </div>

                                    </div>
                              ))
                        )}

                        </div>

                        <div className="py-5">
                        </div>

                        <div className="flex flex-row items-center justify-between w-full md:px-8 py-2">

                        <p className="text-[25px] md:text-[37px] text-black dark:text-white ml-2 md:ml-0">
                              My Likes
                        </p>

                        <select
                              value={`${sortOrder[0]},${sortOrder[1]}`}
                              onChange={(e) => setSortOrder(e.target.value.split(","))}
                              className="text-[12px] md:text-base bg-[#F2F2F2] dark:bg-[#7E7AE6] text-black dark:text-white border border-gray-400 rounded-lg p-2 mr-2 md:mr-0"
                        >
                              <option value={["title", "ASC"]}>A-Z</option>
                              <option value={["title", "DESC"]}>Z-A</option>
                              <option value={["created_at", "DESC"]}>Newest</option>
                              <option value={["created_at", "ASC"]}>Oldest</option>
                        </select>

                  </div>


                  <div className="flex flex-row flex-wrap items-center justify-center gap-6 w-full md:px-8 py-4">

                        {likedRecipePromiseWait ? (
                              <p>Loading recipes...</p>
                        ) : likedRecipes.length === 0 ? (
                              <p>Upload a Recipe to Get Started!</p>
                        ) : (
                              likedRecipes.map((recipe) => (
                                    <div key={`${recipe.id}`} 
                                    className="aspect-square w-60 h-60 rounded-xl bg-[#D9D9D9] dark:bg-[#121212] text-center border-2 border-white p-5 flex flex-col items-center justify-between relative">
                                    {
                                    // recipe.photoID && 
                                    (
                                          <Image
                                                src="/placeholder-items/pasta.png"
                                                alt="Recipe Image"
                                                width={80}
                                                height={80}
                                          />
                                    )}

                                    <div className="flex-row absolute top-3 right-3">
                                          <Image
                                                src="/ui-buttons/like-red.png"
                                                alt="like-heart"
                                                width={20}
                                                height={20}
                                          />
                                          <p className="text-black dark:text-white">
                                                {recipe.num_likes}
                                          </p>
                                    </div>

                                    

                                    <p className="text-[15.5px] text-black dark:text-white">
                                          {recipe.title}
                                    </p>

                                    <div className="flex flex-col items-center">

                                          <button
                                                type="button"
                                                className="cursor-pointer border-0 bg-[#7E7AE6] text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] px-5 py-1"
                                                onClick={() => router.push(`/signed-in-only-pages/recipe-view/${recipe.id}`)}
                                          >
                                                View
                                          </button>

                                          <div className="py-0.5">
                                          </div>

                                          {/* <button
                                                type="button"
                                                className="cursor-pointer border-0 bg-[#7E7AE6] text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] px-5 py-1"
                                                onClick={() => router.push(`/signed-in-only-pages/recipe-edit/${recipe.id}`)}
                                          >
                                                Edit
                                          </button> */}
                                    </div>

                                    </div>
                              ))
                        )}

                        </div>

                        <div className="py-5">
                        </div>

                        <div className="py-5">
                        </div>

                        <a href="/recipe-browse">
                              <button
                                    type="button"
                                    className="cursor-pointer border-0 bg-[#7E7AE6] text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] px-5 py-1"
                                    onClick={() => router.push(`/recipe-browse`)}
                              >
                                    Browse Everyone's Recipes
                              </button>
                        </a>

                        <div className="py-5">
                        </div>
                  </div>
      </div>
);
}

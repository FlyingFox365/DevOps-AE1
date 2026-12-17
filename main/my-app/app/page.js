"use client";

import Image from "next/image";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function MyRecipes() {

const [recipes, setRecipes] = useState([]);
const [recipePromiseWait, setRecipePromiseWait] = useState(true);
const [sortOrder, setSortOrder] = useState(["title", "ASC"]);
const { data: session } = useSession();
const isLoggedIn = !!session;

const router = useRouter();

useEffect(() => {
async function getRecipes() {
      try {
            const response = await fetch(
            `/api/getAllRecipesWithThumbnail?order=${sortOrder[0]}&direction=${sortOrder[1]}`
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
}, [sortOrder]);

return (
      <div className="items-center justify-center flex-col bg-[#D9D9D9] dark:bg-[#121212] md:p-10">
        
            <div className="rounded-xl bg-[#CCCCFF] dark:bg-[#37305C] text-center h-full flex-col border-2 border-white">

                  <div className="flex flex-wrap items-center justify-between w-full md:flex-nowrap md:px-8 py-2">

                        <div className="flex flex-col items-start gap-[12px] ml-2 min-h-[80px] md:ml-0 md:min-h-0 md:flex-row md:gap-[8px]">

                        {isLoggedIn && (

                        <button
                            type="button"
                            className="bg-[#F2F2F2] dark:bg-[#7E7AE6] text-black dark:text-white border border-gray-400 rounded-lg p-1 md:p-2 hover:bg-[#D9D9D9] dark:hover:bg-[#6B68D8] cursor-pointer"                            
                            onClick={() => router.push(`/signed-in-only-pages/recipe-upload`)}
                        >
                            Upload Recipe
                        </button>
                        )}
                        
                        {isLoggedIn && (
                        <button
                            type="button"
                            className="bg-[#F2F2F2] dark:bg-[#7E7AE6] text-black dark:text-white border border-gray-400 rounded-lg p-1 md:p-2 hover:bg-[#D9D9D9] dark:hover:bg-[#6B68D8] cursor-pointer"
                            onClick={() => router.push(`/signed-in-only-pages/my-recipes`)}
                        >
                            My Recipes
                        </button>
                        )}

                        {!isLoggedIn && (
                        <button
                            type="button"
                            className="bg-[#F2F2F2] dark:bg-[#7E7AE6] text-[12px] md:text-base text-black dark:text-white border border-gray-400 rounded-lg p-2 hover:bg-[#D9D9D9] dark:hover:bg-[#6B68D8] cursor-pointer"
                            onClick={() => {
                                if (recipes.length > 0) {
                                    const randomRecipeIndex = Math.floor(Math.random() * recipes.length);
                                    router.push(`/signed-in-only-pages/recipe-view/${recipes[randomRecipeIndex].recipeID}`);
                                }
                            }}
                        >
                            Random Recipe
                        </button>                        
                        )}

                        </div>

                        <p className="w-full text-[37px] text-black dark:text-white mt-2 md:mt-0 md:w-auto md:order-none order-3">
                              Browse Recipes
                        </p>

                        <select
                              value={`${sortOrder[0]},${sortOrder[1]}`}
                              onChange={(e) => setSortOrder(e.target.value.split(","))}
                              className="text-[12px] md:text-base bg-[#F2F2F2] dark:bg-[#7E7AE6] text-black dark:text-white border border-gray-400 rounded-lg p-2 mr-2 md:mr-0 -translate-y-6 md:translate-y-0"
                        >
                              <option value={["title", "ASC"]}>A-Z</option>
                              <option value={["title", "DESC"]}>Z-A</option>
                              <option value={["num_likes", "DESC"]}>Most Liked</option>
                              <option value={["created_at", "DESC"]}>Newest</option>
                              <option value={["created_at", "ASC"]}>Oldest</option>
                        </select>

                  </div>


                  <div className="flex flex-row flex-wrap items-center justify-center gap-6 w-full md:px-8 py-4">

                        {recipePromiseWait ? (
                              <p>Loading recipes...</p>
                        ) : recipes.length === 0 ? (
                              <p>No Recipes Found!</p>
                        ) : (
                              recipes.map((recipe) => (
                                    <div key={`${recipe.id}`} 
                                    className="aspect-square w-60 h-60 rounded-xl bg-[#D9D9D9] dark:bg-[#121212] text-center border-2 border-white p-5 flex flex-col items-center justify-between relative">
                                    {recipe.image && (
                                          <Image
                                                src= {recipe.image}
                                                alt="Recipe Image"
                                                width={80}
                                                height={80}
                                                unoptimized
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
                                    </div>

                                    </div>
                              ))
                        )}

                        </div>

                        <div className="py-5">
                        </div>
                  </div>
      </div>
);
}

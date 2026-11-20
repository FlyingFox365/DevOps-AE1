import Image from "next/image";

export default function myRecipes() {
      return (
            <div>
                  <p>My Recipes</p>

                  <button>
                        <li><a href="/signed-in-only-pages/recipe-upload" className="flex flex-col items-center text-white">
                              <Image
                              src="/ui-buttons/settings.png"
                              alt="Settings Icon"
                              width={30}
                              height={30}
                              className="object-contain"
                              />
                              Upload Recipe
                        </a></li>
                  </button>
            </div>
      );
}
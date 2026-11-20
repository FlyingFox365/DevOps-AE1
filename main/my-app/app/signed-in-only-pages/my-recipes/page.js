"use client";

import React from "react";

export default function MyRecipesPage() {
  const steps = [
    "Cook The Pasta",
    "Add The Sauce",
    "Add Seasoning",
    "Stir Thoroughly",
    "Enjoy!",
  ];
  const ingredients = [
    "4 Onions",
    "500g Pasta",
    "3 Tomatoes",
    "200ml Water",
    "Salt",
  ];

  let imageLayout = "w-[250px] h-[250px] object-cover -m-[50px] max-w-none";

  let stepsCounter = 0;
  const stepsList = [];

  while (stepsCounter < steps.length) {
    stepsList.push(
      <p key={stepsCounter + 1} className="w-[320px] text-black">
        {stepsCounter + 1}. {steps[stepsCounter]}
      </p>,
    );
    stepsCounter++;
  }

  let ingredientsCounter = 0;
  const ingredientsList = [];

  while (ingredientsCounter < ingredients.length) {
    ingredientsList.push(
      <p key={ingredientsCounter + 1} className="w-[320px] text-black">
        {ingredientsCounter + 1}. {ingredients[ingredientsCounter]}
      </p>,
    );
    ingredientsCounter++;
  }

  return (
    <div>
      <div className="flex justify-between">
        <h1 className="text-[40px] text-black ml-[80px]">My Recipes</h1>

        <h1 className="text-[40px] text-black mr-[80px]">Public</h1>
      </div>

      <div className="flex items-start gap-[200px]">
        <div>
          <div className="w-[250px] h-[250px] bg-gray-300 p-[50px] ml-20 mt-15">
            <img
              src="/placeholder-items/pasta.png"
              alt="Recipe Image"
              className={imageLayout}
            />
          </div>

          <h2 className="text-[30px] text-black ml-[80px] mt-5">Pasta</h2>
        </div>

        <div className="w-[600px] h-[450px] p-[50px] mt-5">
          <div className="flex items-start gap-[50px] -mt-[20px]">
            <div className="w-[200px]">
              <h2 className="text-[40px] text-black -translate-x-[100px]">
                Steps
              </h2>

              <div className="-translate-x-[100px]">{stepsList}</div>
            </div>

            <div className="w-[200px]">
              <h2 className="text-[40px] text-black">Ingredients</h2>

              {ingredientsList}
            </div>
          </div>

          <div className="flex mt-[100px]">
            <button
              type="button"
              className="text-[30px] text-black -translate-x-[100px]"
            >
              Update
            </button>

            <button
              type="button"
              className="text-[30px] text-black translate-x-[160px]"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

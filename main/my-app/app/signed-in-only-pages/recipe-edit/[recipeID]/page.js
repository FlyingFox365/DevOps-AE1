"use client";

import React from "react";
import { useParams } from "next/navigation";

export default function EditRecipe() {
  const params = useParams();
  const recipeID = params.recipeID;
  const [recipes, setRecipes] = React.useState([
    {
      name: "Pasta",
      image: "/placeholder-items/pasta.png",
      privacy: "Public",
      steps: [
        "Cook The Pasta",
        "Add The Sauce",
        "Add Seasoning",
        "Stir Thoroughly",
        "Enjoy!",
      ],
      ingredients: [
        "4 Onions",
        "500g Pasta",
        "3 Tomatoes",
        "200ml Water",
        "Salt",
      ],
    },

    {
      name: "Pizza",
      image: "/placeholder-items/pizza.png",
      privacy: "Public",
      steps: [
        "Make The Dough",
        "Spread The Sauce",
        "Sprinkle The Cheese",
        "Add Your Toppings",
        "Cook The Pizza",
      ],
      ingredients: ["Pizza Dough", "Tomato Sauce", "Cheese", "Toppings"],
    },
  ]);

  const [currentSelectedRecipe, setCurrentSelectedRecipe] = React.useState(0);
  const [currentlyEditingRecipe, setCurrentlyEditingRecipe] =
    React.useState("");
  const [showRecipeDropdown, setShowRecipeDropdown] = React.useState(false);
  const [editedRecipeError, setEditedRecipeError] = React.useState(false);
  const [editedStepsError, setEditedStepsError] = React.useState(false);
  const [editedIngredientsError, setEditedIngredientsError] =
    React.useState(false);
  const [privateRecipe, setPrivateRecipe] = React.useState(false);
  React.useState(false);


    let publicorPrivate

    if (privateRecipe === true) {
        publicorPrivate = "Private";
    } else {
        publicorPrivate = "Public";
    }


  if (recipes.length === 0) {
    return (
      <div className="-ml-15 md:ml-0">
        <h1 className="text-[28px] md:text-[40px] text-black dark:text-white ml-[80px]">Edit Recipe</h1>
        <p className="text-black dark:text-white ml-[80px] mt-5">
          You haven't created any recipes yet.
        </p>
      </div>
    );
  }

  let imageLayout = "w-[250px] h-[250px] object-cover -m-[50px] max-w-none";

  let stepsCounter = 0;
  const stepsList = [];

  while (stepsCounter < recipes[currentSelectedRecipe].steps.length) {
    const stepIndex = stepsCounter;
    if (currentlyEditingRecipe !== "") {
      stepsList.push(
        <textarea
          key={stepsCounter + 1}
          className="w-[250px] resize-none bg-white text-black h-[30px] break-words"
          value={currentlyEditingRecipe.steps[stepIndex]}
          onChange={(e) => {
            let editedStepsCounter = 0;
            const editedStepsList = [];

            while (editedStepsCounter < currentlyEditingRecipe.steps.length) {
              if (editedStepsCounter === stepIndex) {
                editedStepsList.push(e.target.value);
              } else {
                editedStepsList.push(
                  currentlyEditingRecipe.steps[editedStepsCounter],
                );
              }
              editedStepsCounter++;
            }

            let checkEditedStepsCounter = 0;
            let editedStepsErrorFound = false;

            while (checkEditedStepsCounter < editedStepsList.length) {
              if (editedStepsList[checkEditedStepsCounter].trim() === "") {
                editedStepsErrorFound = true;
              }
              checkEditedStepsCounter++;
            }

            if (editedStepsErrorFound) {
              setEditedStepsError(true);
            } else {
              setEditedStepsError(false);
            }

            const changedRecipe = {
              name: currentlyEditingRecipe.name,
              image: currentlyEditingRecipe.image,
              privacy: currentlyEditingRecipe.privacy,
              steps: editedStepsList,
              ingredients: currentlyEditingRecipe.ingredients,
            };
            setCurrentlyEditingRecipe(changedRecipe);
          }}
        />,
      );
    } else {
      stepsList.push(
        <p key={stepsCounter + 1} className="w-[320px] text-black dark:text-white">
          {stepsCounter + 1}.{" "}
          {recipes[currentSelectedRecipe].steps[stepsCounter]}
        </p>,
      );
    }
    stepsCounter++;
  }

  let ingredientsCounter = 0;
  const ingredientsList = [];

  while (
    ingredientsCounter < recipes[currentSelectedRecipe].ingredients.length
  ) {
    const ingredientIndex = ingredientsCounter;
    if (currentlyEditingRecipe !== "") {
      ingredientsList.push(
        <textarea
          key={ingredientsCounter + 1}
          className="w-[250px] h-[30px] bg-white text-black resize-none overflow-y-auto"
          value={currentlyEditingRecipe.ingredients[ingredientIndex]}
          onChange={(e) => {
            let editedIngredientsCounter = 0;
            const editedIngredientsList = [];

            while (
              editedIngredientsCounter <
              currentlyEditingRecipe.ingredients.length
            ) {
              if (editedIngredientsCounter === ingredientIndex) {
                editedIngredientsList.push(e.target.value);
              } else {
                editedIngredientsList.push(
                  currentlyEditingRecipe.ingredients[editedIngredientsCounter],
                );
              }
              editedIngredientsCounter++;
            }

            let checkEditedIngredientsCounter = 0;
            let editedIngredientsErrorFound = false;

            while (
              checkEditedIngredientsCounter < editedIngredientsList.length
            ) {
              if (
                editedIngredientsList[checkEditedIngredientsCounter].trim() ===
                ""
              ) {
                editedIngredientsErrorFound = true;
              }
              checkEditedIngredientsCounter++;
            }

            if (editedIngredientsErrorFound) {
              setEditedIngredientsError(true);
            } else {
              setEditedIngredientsError(false);
            }

            const changedRecipe = {
              name: currentlyEditingRecipe.name,
              image: currentlyEditingRecipe.image,
              privacy: currentlyEditingRecipe.privacy,
              steps: currentlyEditingRecipe.steps,
              ingredients: editedIngredientsList,
            };
            setCurrentlyEditingRecipe(changedRecipe);
          }}
        />,
      );
    } else {
      ingredientsList.push(
        <p key={ingredientsCounter + 1} className="w-[320px] text-black dark:text-white">
          {ingredientsCounter + 1}.{" "}
          {recipes[currentSelectedRecipe].ingredients[ingredientsCounter]}
        </p>,
      );
    }
    ingredientsCounter++;
  }

  let recipeDropdownCounter = 0;
  const recipeDropdownList = [];

  while (recipeDropdownCounter < recipes.length) {
    const recipeIndex = recipeDropdownCounter;
    recipeDropdownList.push(
      <button
        type="button"
        key={recipeIndex}
        className="text-[20px] text-black dark:text-white text-left"
        onClick={() => {
          setCurrentSelectedRecipe(recipeIndex);
          setShowRecipeDropdown(false);
        }}
      >
        {recipes[recipeIndex].name}
      </button>,
    );
    recipeDropdownCounter++;
  }

  let recipeName;
  let recipeChoices;

  if (currentlyEditingRecipe !== "") {
    recipeName = (
      <div>
        <textarea
          className="w-[230px] h-[35px] resize-none md:ml-[80px] mt-5 text-[30px] bg-white text-black overflow-hidden"
          value={currentlyEditingRecipe.name}
          onChange={(e) => {
            if (e.target.value.trim() === "") {
              setEditedRecipeError(true);
            } else {
              setEditedRecipeError(false);
            }

            const changedRecipe = {
              name: e.target.value,
              image: currentlyEditingRecipe.image,
              privacy: currentlyEditingRecipe.privacy,
              steps: currentlyEditingRecipe.steps,
              ingredients: currentlyEditingRecipe.ingredients,
            };
            setCurrentlyEditingRecipe(changedRecipe);
          }}
        />

        {editedRecipeError && (
          <p className="text-sm text-[#FF0000] md:translate-x-[80px]">
            Please enter recipe name before saving
          </p>
        )}
      </div>
    );

    recipeChoices = (
      <div className="flex mt-[40px] md:-translate-x-[100px] gap-[100px]">
        <button
          type="button"
          className="text-[30px] text-black dark:text-white"
          onClick={() => {
            setEditedRecipeError(false);
            setEditedStepsError(false);
            setEditedIngredientsError(false);

            if (currentlyEditingRecipe.name.trim() === "") {
              setEditedRecipeError(true);
              return;
            }

            let editedStepsCounter = 0;

            while (editedStepsCounter < currentlyEditingRecipe.steps.length) {
              if (
                currentlyEditingRecipe.steps[editedStepsCounter].trim() === ""
              ) {
                setEditedStepsError(true);
                return;
              }
              editedStepsCounter++;
            }

            let editedIngredientsCounter = 0;

            while (
              editedIngredientsCounter <
              currentlyEditingRecipe.ingredients.length
            ) {
              if (
                currentlyEditingRecipe.ingredients[
                  editedIngredientsCounter
                ].trim() === ""
              ) {
                setEditedIngredientsError(true);
                return;
              }

              editedIngredientsCounter++;
            }

            let editedRecipeCounter = 0;
            const editedRecipesList = [];

            while (editedRecipeCounter < recipes.length) {
              if (editedRecipeCounter === currentSelectedRecipe) {
                editedRecipesList.push(currentlyEditingRecipe);
              } else {
                editedRecipesList.push(recipes[editedRecipeCounter]);
              }
              editedRecipeCounter++;
            }
            setRecipes(editedRecipesList);
            setCurrentlyEditingRecipe("");
          }}
        >
          Save
        </button>

        <button
          type="button"
          className="text-[30px] text-black dark:text-white"
          onClick={() => {
            setEditedRecipeError(false);
            setEditedStepsError(false);
            setEditedIngredientsError(false);
            setCurrentlyEditingRecipe("");
          }}
        >
          Cancel
        </button>
      </div>
    );
  } else {
    recipeName = (
      <div className="text-[30px] text-black dark:text-white md:ml-[80px] mt-5">
        <button
          type="button"
          className="text-[30px] text-black dark:text-white"
          onClick={() => {
            setShowRecipeDropdown(!showRecipeDropdown);
          }}
        >
          {recipes[currentSelectedRecipe].name}
        </button>

        {showRecipeDropdown && (
          <div className="flex flex-col">{recipeDropdownList}</div>
        )}
      </div>
    );

    recipeChoices = (
      <div>
        <div className="flex mt-[20px] gap-[40px]">
          <button
            type="button"
            className="cursor-pointer border-0 bg-[#7E7AE6] text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] px-3 py-1 md:-translate-x-[100px]"
            onClick={() => {
              setCurrentlyEditingRecipe(recipes[currentSelectedRecipe]);
            }}
          >
            Update
          </button>

          <button
            type="button"
            className="cursor-pointer border-0 bg-[#7E7AE6] text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] px-3 py-1 md:-translate-x-[80px]"
            onClick={() => {
              let removeCounter = 0;
              const remainingRecipes = [];

              while (removeCounter < recipes.length) {
                if (removeCounter !== currentSelectedRecipe) {
                  remainingRecipes.push(recipes[removeCounter]);
                }
                removeCounter++;
              }
              setRecipes(remainingRecipes);

              if (remainingRecipes.length > 0) {
                setCurrentSelectedRecipe(0);
              }
            }}
          >
            Delete
          </button>
        </div>
      </div>
    );
  }

  async function updatePrivacy() {
      try {
            const response = await fetch(
              `/api/updateRecipePrivacy?recipeId=${recipes[currentSelectedRecipe].id}`,
              {
                  method: "POST",
                  headers: {
                      "Content-Type": "application/json"
                  },
                  body: JSON.stringify({
                      is_public: recipes[currentSelectedRecipe].privacy === "Public" ? 1 : 0,
                      is_hidden: recipes[currentSelectedRecipe].privacy === "Private" ? 1 : 0
                  })
              }
          );

            const data = await response.json();

            if (!response.ok) {
            throw new Error(data.error);
            }
      } catch (error) {
            console.log(error)
      }
}

  return (
    <div className="bg-[#D9D9D9] dark:bg-[#121212] text-black dark:text-white overflow-x-hidden">

      
      <div className="flex justify-between items-center px-5 md:px-0">
        <h1 className="text-[28px] md:text-[40px] text-black dark:text-white md:ml-[80px]">Edit Recipe</h1>

        {<button
          type="button"
          className="text-[28px] md:text-[40px] text-black dark:text-white md:mr-[80px]"
          onClick={() => {
            let privacyCounter = 0;
            const changedPrivacyRecipesList = [];

            while (privacyCounter < recipes.length) {
              if (privacyCounter === currentSelectedRecipe) {
                let changedPrivacy;

                if (recipes[privacyCounter].privacy === "Public") {
                  changedPrivacy = "Private";
                } else {
                  changedPrivacy = "Public";
                }

                const changedRecipe = {
                  name: recipes[privacyCounter].name,
                  image: recipes[privacyCounter].image,
                  privacy: changedPrivacy,
                  steps: recipes[privacyCounter].steps,
                  ingredients: recipes[privacyCounter].ingredients,
                };
                changedPrivacyRecipesList.push(changedRecipe);
              } else {
                changedPrivacyRecipesList.push(recipes[privacyCounter]);
              }
              privacyCounter++;
            }
            updatePrivacy();
            setRecipes(changedPrivacyRecipesList);
          }}
        >
          Recipe is {recipes[currentSelectedRecipe].privacy}
        </button> }
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-start md:gap-[200px]">
        <div>
          <div className="w-[250px] h-[250px] bg-[#CCCCFF] dark:bg-[#37305C] p-[50px] md:ml-20 mt-5">
            <img
              src={recipes[currentSelectedRecipe].image}
              alt="Recipe Image"
              className={imageLayout}
            />
          </div>
          {recipeName}
        </div>

        <div className="w-full md:w-[600px] min-h-[450px] p-5 md:p-[50px]">
          <div className="flex flex-col md:flex-row items-start gap-5 md:gap-[50px] mt-5 md:-mt-[20px]">
            <div className="w-[250px]">
              <h2 className="text-[28px] md:text-[40px] text-black dark:text-white md:-translate-x-[100px]">
                Steps
              </h2>

              <div className="md:-translate-x-[100px]">{stepsList}</div>
              {editedStepsError && (
                <p className="text-sm text-[#FF0000] md:-translate-x-[100px]">
                  Please don't leave any step fields blank
                </p>
              )}
            </div>

            <div className="w-[250px]">
              <h2 className="text-[28px] md:text-[40px] text-black dark:text-white">Ingredients</h2>

              {ingredientsList}
              {editedIngredientsError && (
                <p className="text-sm text-[#FF0000]">
                  Please don't leave any ingredient fields blank
                </p>
              )}
            </div>
          </div>
          {recipeChoices}
        </div>
      </div>
    </div>
  );
}

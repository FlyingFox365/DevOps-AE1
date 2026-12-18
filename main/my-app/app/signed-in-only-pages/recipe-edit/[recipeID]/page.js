"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function EditRecipe() {
  const { data: session } = useSession();
  const router = useRouter();
  const params = useParams();
  const recipeID = params.recipeID;
  console.log("ROUTE PARAMS:", params);
  console.log("RECIPE ID:", recipeID);
  const [recipes, setRecipes] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [pageError, setPageError] = React.useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [imageFile, setImageFile] = React.useState(null);
  const [imagePreview, setImagePreview] = React.useState(null);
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

  React.useEffect(() => {
    if (!recipeID) return;

    async function loadRecipe() {
      setLoading(true);
      setPageError("");

      try {
        console.log("FETCHING RECIPE ID:", recipeID);

        const response =  await fetch(`/api/getRecipeById?id=${recipeID}`);

        const data = await response.json();

        console.log("API RESPONSE:", data);

        if (!response.ok) {
          throw new Error(data.error)
        }

        const recipe = data.RecipeDetails[0];

        let recipeImage = "/dish-icons/light-dish-icon.png";

        try {
            const imageResponse = await fetch(
                `/api/getImageByRecipeId?id=${recipe.id}`
            );

            if (imageResponse.ok) {
                const imageData = await imageResponse.json();

                if (imageData.image) {
                    recipeImage = imageData.image;
                }
            }

        } catch (error) {
            console.error("Failed to load recipe image:", error);
        }

        const formattedRecipe = {
          id: recipe.id,
          name: recipe.title,
          description: recipe.description ?? "",
          image: recipeImage,
          privacy: recipe.is_public ? "Public" : "Private",
          steps: (data.Steps).map(step => 
            typeof step === "string" ? step : step.instruction
          ),
          ingredients: (data.Ingredients).map( ingredient => 
            Array.isArray(ingredient) ? `${ingredient[0]}, ${ingredient[1]}` : `${ingredient.name}, ${ingredient.quantity}`
          )
        }

        setRecipes([formattedRecipe]);
        setCurrentSelectedRecipe(0);
        setCurrentlyEditingRecipe("");
      } catch (error) {
        console.error("Loading recipe:", error);
        setPageError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadRecipe()
  }, [recipeID])

  async function upadteRecipe() {
    if (!currentlyEditingRecipe) return;

    setSaveError("");
    setEditedRecipeError(false);
    setEditedStepsError(false);
    setEditedIngredientsError(false);

    const invalidName = currentlyEditingRecipe.name.trim() === "";

    const invalidSteps = currentlyEditingRecipe.steps.some(step => step.trim() === "" );

    const invalidIngredients = currentlyEditingRecipe.ingredients.some(ingredient => 
      ingredient.trim() === ""
    );

    setEditedRecipeError(invalidName);
    setEditedStepsError(invalidSteps);
    setEditedIngredientsError(invalidIngredients);

    if (invalidName || invalidSteps || invalidIngredients) {
      return;
    }

    const formattedIngredients = currentlyEditingRecipe.ingredients.map(ingredient => {
      const [name, ...quantity] = ingredient.split(",");

      return [
        name.trim(),
        quantity.join(",").trim()
      ];
    });

    if (formattedIngredients.some(
      ingredient => !ingredient[0] || !ingredient[1]
    )) {
      setSaveError("Enter ingredients as: name, quantity");
      return;
    }

    const formData = new FormData();

    formData.append("title", currentlyEditingRecipe.name);
    formData.append("description", currentlyEditingRecipe.description ?? "");
    formData.append("is_public", String(currentlyEditingRecipe.privacy === "Public"));
    formData.append("is_hidden", String(currentlyEditingRecipe.privacy === "Private"));
    formData.append("ingredients", JSON.stringify(formattedIngredients));
    formData.append("steps", JSON.stringify(currentlyEditingRecipe.steps));
    if (imageFile) {
      formData.append("photos", imageFile);
    }

    setSaving(true);

    try {
        const response = await fetch(
            `/api/editRecipe?recipeId=${recipes[currentSelectedRecipe].id}`,
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        const updatedRecipe = {
            ...recipes[currentSelectedRecipe],
            ...currentlyEditingRecipe,
            id: recipes[currentSelectedRecipe].id,
            image: imagePreview || recipes[currentSelectedRecipe].image
        };

        setRecipes(previous =>
            previous.map((recipe, index) =>
                index === currentSelectedRecipe
                    ? updatedRecipe
                    : recipe
            )
        );

        setCurrentlyEditingRecipe("");
        setImageFile(null);
        setImagePreview(null);

        console.log("Recipe updated:", data.recipeId);

    } catch (error) {
        console.error("Recipe update error:", error);
        setSaveError(error.message);

    } finally {
        setSaving(false);
    }
  }

  async function deleteRecipe() {
    if (deleting) return;

    const recipe = recipes[currentSelectedRecipe];

    if (!recipe) return;

    if (!session?.user?.email) {
        setSaveError("You must be logged in to delete a recipe.");
        return;
    }

    const confirmDelete = window.confirm(
        `Are you sure you want to delete "${recipe.name}"?`
    );

    if (!confirmDelete) return;

    setDeleting(true);
    setSaveError("");

    try {
        const response = await fetch(
            `/api/editRecipe?recipeId=${encodeURIComponent(recipe.id)}&email=${encodeURIComponent(session.user.email)}`,
            {
                method: "DELETE"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Failed to delete recipe");
        }

        console.log("Recipe deleted:", data.recipeId);

        setRecipes(previous =>
            previous.filter(
                item => item.id !== recipe.id
            )
        );

        router.push("/signed-in-only-pages/my-recipes");

    } catch (error) {
        console.error("Recipe deletion error:", error);
        setSaveError(error.message);

    } finally {
        setDeleting(false);
    }
  }

  function selectNewImage(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!allowedTypes.includes(file.type) || file.size === 0 || file.size > 5 * 1024 * 1024) {
        setSaveError("Select a JPG, PNG or WebP image under 5 MB.");
        return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setSaveError("");
}

    let publicorPrivate

    if (privateRecipe === true) {
        publicorPrivate = "Private";
    } else {
        publicorPrivate = "Public";
    }


  if (loading) {
      return (
          <p className="text-black dark:text-white">
              Loading recipe...
          </p>
      );
  }

  if (pageError) {
      return (
          <p className="text-red-500">
              Error loading recipe: {pageError}
          </p>
      );
  }

  if (recipes.length === 0) {
      return (
          <p className="text-black dark:text-white">
              Recipe not found.
          </p>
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
          className="w-[220px] md:w-[250px] resize-none bg-white text-black h-[30px] break-words"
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

            setCurrentlyEditingRecipe(previous => ({
              ...previous,
              steps: editedStepsList
            }));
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
          className="w-[220px] md:w-[250px] h-[30px] bg-white text-black resize-none overflow-y-auto"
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
            setCurrentlyEditingRecipe(previous => ({
              ...previous,
              ingredients: editedIngredientsList
            }));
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
            setCurrentlyEditingRecipe(previous => ({
              ...previous,
              name: e.target.value
            }));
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
          disabled={saving}
          className="text-[30px] text-black dark:text-white"
          onClick={upadteRecipe}
        >
          {saving ? "Saving...": "Save"}
        </button>

        <button
          type="button"
          className="text-[30px] text-black dark:text-white -ml-8 md:ml-0"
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
          {recipes[0].name}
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
            disabled={deleting}
            className="cursor-pointer border-0 bg-[#7E7AE6] text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] px-3 py-1 md:-translate-x-[80px]"
            onClick={deleteRecipe}
          >
            {deleting ? "Deleting...": "Delete"}
          </button>
          {saveError && (
            <p className="text-red-500 mt-3">
                {saveError}
            </p>
          )}
        </div>
      </div>
    );
  }

  async function updatePrivacy(newPrivacy) {
    try {
        const response = await fetch(
            `/api/updateRecipePrivacy?recipeId=${recipes[currentSelectedRecipe].id}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    is_public: newPrivacy === "Public" ? 1 : 0,
                    is_hidden: newPrivacy === "Private" ? 1 : 0
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }
      } catch (error) {
          console.log(error);
      }
  }

  return (
    <div className="bg-[#D9D9D9] dark:bg-[#121212] text-black dark:text-white overflow-x-hidden">

      <div className="rounded-xl mx-3 my-3 md:mx-10 md:my-10 bg-[#CCCCFF] dark:bg-[#37305C] border-2 border-white">

      
      <div className="flex justify-between items-center px-5 md:px-0">
        <h1 className="text-[28px] md:text-[40px] text-black dark:text-white md:ml-[80px]">Edit Recipe</h1>

        {<button
          type="button"
          className="text-[28px] md:text-[40px] text-black dark:text-white md:mr-[80px]"
          onClick={async () => {
            const changedPrivacy =
              recipes[currentSelectedRecipe].privacy === "Public"
                  ? "Private"
                  : "Public";

          updatePrivacy(changedPrivacy);

          setRecipes(prev => prev.map((recipe, index) =>
              index === currentSelectedRecipe
                  ? { ...recipe, privacy: changedPrivacy }
                  : recipe
                ));
            }}
        >
          Recipe is {recipes[currentSelectedRecipe].privacy}
        </button> }
      </div>
      <p>defaults to private</p>

      <div className="flex flex-col md:flex-row items-center md:items-start md:gap-[200px]">
        <div>
          <div className="w-[250px] h-[250px] bg-[#CCCCFF] dark:bg-[#37305C] p-[50px] md:ml-20 mt-5">
            <img
              src={imagePreview ||recipes[currentSelectedRecipe].image}
              alt="Recipe Image"
              className={imageLayout}
            />
          </div>
          {currentlyEditingRecipe !== "" && (
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={selectNewImage}
              className="mt-3 md:ml-20"
            />
          )}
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

            <div className="w-[250px] md:-ml-20">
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
    </div>
  );
}

"use client"
import React, { useState } from "react";
import { useSession } from "next-auth/react";

export default function RecipeUpload() {
    const { data: session, status } = useSession();

    const [uploadedImage,setUploadedImage] = React.useState();
    const [imageFile, setImageFile] = React.useState();
    const [steps, setSteps] = React.useState([""]);
    const [currentSteps, setCurrentSteps] = React.useState(0);
    const [ingredients, setIngredients] = React.useState([""]);
    const [currentIngredients, setCurrentIngredients] = React.useState(0);
    const [imageError,setImageError] = React.useState(false);
    const [recipe,setRecipe] = React.useState("");
    const [recipeError, setRecipeError] = React.useState(false);
    const [stepsError, setStepsError] = React.useState(false);
    const [ingredientsError, setIngredientsError] = React.useState(false);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");
    const [saveSuccess, setSaveSuccess] = useState(false);

    const email = session?.user?.email;

    async function saveRecipe(e) {
        e.preventDefault();

        setRecipeError(false);
        setImageError(false);
        setStepsError(false);
        setIngredientsError(false);
        setSaveError("");
        setSaveSuccess(false);

        const invalidRecipe = recipe.trim() === "";
        const invalidImage = !imageFile;
        const invalidSteps = steps.some(step => step.trim() === "");
        const invalidIngredients = ingredients.some(ingredient => ingredient.trim() === "");

        setRecipeError(invalidRecipe);
        setImageError(invalidImage);
        setStepsError(invalidSteps);
        setIngredientsError(invalidIngredients);

        if (invalidRecipe || invalidImage || invalidSteps || invalidIngredients) {
            return;
        }

        if (status !== "authenticated" || !email) {
            setSaveError("You must be logged in to save a recipe.");
            return;
        }

        const formattedIngredients = ingredients.map(ingredient => {
            const [name, ...quantity] = ingredient.split(",");

            return [
                name.trim(),
                quantity.join(",").trim()
            ];
        })

        if (formattedIngredients.some(
            ingredient => !ingredient[0] || !ingredient[1]
        )) {
            setSaveError(
                "Enter ingredients as: name, quantity"
            );
            return;
        }

        // const recipeData = {
        //     title: recipe,
        //     description: "",
        //     is_public: true,
        //     is_hidden: false,
        //     ingredients: formattedIngredients,
        //     steps: steps,
        //     photos: []
        // }

        const formData = new FormData();

        formData.append("title", recipe);
        formData.append("description", "");
        formData.append("is_public", "true");
        formData.append("is_hidden", "false");
        formData.append("ingredients", JSON.stringify(formattedIngredients));
        formData.append("steps", JSON.stringify(steps));
        formData.append("photos", imageFile);

        setSaving(true);

        try {
            const response = await fetch(
                `/api/addRecipe?email=${encodeURIComponent(email)}`,
                {
                    method: "POST",
                    body: formData
                }
            );

            const data = await response.json();

            if(!response.ok) {
                throw new Error(data.error || "Failed to save recipe");
            }

            console.log("Recipe created", data.recipeId);

            setSaveSuccess(true);
        } catch(error) {
            console.error("Error saving recipe:", error);
            setSaveError(error.message);
        } finally {
            setSaving(false);
        }
    }

    function selectImage(event) {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type) || file.size === 0 || file.size > 5 * 1024 * 1024) {
            setImageFile(null);
            setUploadedImage(null);
            setImageError(true);
            return;
        }

        setImageFile(file);
        setUploadedImage(URL.createObjectURL(file));
        setImageError(false);
    }

    let image
    let imageLayout

    if(uploadedImage){
        image = uploadedImage
        imageLayout = "w-[270px] h-[270px] md:w-[300px] md:h-[300px] object-cover -m-[50px] max-w-none"        
    }

    else{
        image ="/ui-buttons/upload.svg"
        imageLayout = "w-[150px] h-[100px] ml-5 invert dark:invert-0"
    }
    
    return (
        <div className="overflow-x-hidden">

        <form onSubmit={ saveRecipe
//             (e) => {
//             e.preventDefault();
//             setRecipeError(false);
//             setImageError(false)
//             setStepsError(false)
//             setIngredientsError(false)
//             if (recipe.trim() === "") {
//                 setRecipeError(true);
//             }
//             if (!uploadedImage) {
//                 setImageError(true)
//             }

//         let stepsCounter = 0
    
//         while (stepsCounter < steps.length) {
//         if (steps[stepsCounter].trim() === "") {
//         setStepsError(true)
//         }
//         stepsCounter++
//     }

//         let ingredientsCounter = 0

//         while (ingredientsCounter < ingredients.length) {
//         if (ingredients[ingredientsCounter].trim() === "") {
//         setIngredientsError(true)
//     }
//     ingredientsCounter++
// }}
}>


        <div className="flex flex-col md:flex-row items-center md:items-start md:gap-[150px]">
        
        <div className="w-[270px] min-h-[270px] md:w-[300px] md:h-[300px] bg-[#CCCCFF] dark:bg-[#37305C] p-[50px] md:ml-20 mt-15">

        <label htmlFor="recipeImage">
        
        <img src={image} alt="Recipe Image" className={imageLayout}/>
        
        {!uploadedImage && (<p className="text-[30px] text-black dark:text-white ml-12">Upload Image</p>)}

        {imageError && (<p className="text-sm text-[#FF0000] whitespace-nowrap">Please upload a recipe image</p>)}

        </label>

        <input 
            type="file"
            className="mt-14 -ml-10 md:-ml-13 text-black dark:text-white file:text-black dark:file:text-white"
            accept="image/*"
            id="recipeImage" 
            onChange={selectImage}
        />    

        <div>
        <div className="w-[300px] h-[10px] bg-[#CCCCFF] dark:bg-[#37305C] flex items-center p-[30px] -ml-12 mt-10">
            
            <p className="text-[20px] text-black dark:text-white -ml-5">Recipe Name</p>
            
            <input 
                type="text" 
                className="w-[130px] h-[30px] bg-white text-black ml-5"
                value={recipe}
                onChange={(e) => setRecipe(e.target.value)}
            />
            </div>

            {!recipe.trim() && recipeError && (<p className="mt-1 text-sm text-[#FF0000] whitespace-nowrap -ml-10 md:ml-0">Please enter your recipe name</p>)}
            
            </div>
            </div>

        <div className="w-full md:w-[600px] h-auto md:h-[450px] bg-[#CCCCFF] dark:bg-[#37305C] text-white p-5 md:p-[50px] mt-15 mb-10">
            <h1 className="text-[28px] md:text-[40px] text-black dark:text-white">Steps</h1>

            <p className="mb-3 text-sm text-black dark:text-white">Please provide all steps needed</p> 

            <div className="flex items-start gap-[5px]">

            <p className="text-black dark:text-white">{currentSteps + 1}.</p>

            <div className="flex min-w-0 flex-1 flex-col md:flex-row md:items-start md:gap-[5px]">

        <textarea 
            className="w-full min-w-0 md:w-[300px] h-[25px] bg-white text-black resize-none mb-2"
            value={steps[currentSteps]}
            onChange={(e) => {
            let currentNumOfSteps = 0
            const newStepsArray = []

            while (currentNumOfSteps < steps.length) {
                if (currentNumOfSteps === currentSteps) {
                    newStepsArray.push(e.target.value)
                } else {
                    newStepsArray.push(steps[currentNumOfSteps])
                }
                currentNumOfSteps++
            }
            setSteps(newStepsArray)
            let checkStep = 0
            let hasEmptyStep = false

            while (checkStep < newStepsArray.length) {
            if (newStepsArray[checkStep].trim() === "") {
                hasEmptyStep = true
            }
            checkStep++
        }
            setStepsError(hasEmptyStep)
        }}>
        </textarea>

        {stepsError && <p className="text-sm text-[#FF0000]">Don't leave steps blank</p>}

        </div>

        </div>

        <div className="flex flex-wrap md:flex-nowrap gap-[10px] md:ml-[15px]">

        <button 
            type="button" 
            className="mt-[10px] cursor-pointer border-0 bg-[#7E7AE6] text-sm md:text-base px-2 md:px-3 py-1 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]"
            onClick={() => {
            if (currentSteps > 0) {
                setCurrentSteps(currentSteps - 1)
            }
        }}
            >
            Previous
        </button>

        <button
            type="button"
            className="mt-[10px] cursor-pointer border-0 bg-[#7E7AE6] text-sm md:text-base px-2 md:px-3 py-1 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]" 
            onClick={() => {
            let currentNumOfSteps = 0
            const newStepsArray = []

            while (currentNumOfSteps < steps.length) {
                newStepsArray.push(steps[currentNumOfSteps])
                currentNumOfSteps++
            }
            newStepsArray.push("")
            setSteps(newStepsArray)
            setCurrentSteps(currentSteps + 1)
        }}
        >
            + Add step
        </button>

        <button 
            type="button" 
            className="mt-[10px] cursor-pointer border-0 bg-[#7E7AE6] text-sm md:text-base px-2 md:px-3 py-1 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]"
            onClick={() => {
            if (currentSteps < steps.length - 1) {
                setCurrentSteps(currentSteps + 1)
            }
        }}
            >
            Next
        </button>

        </div>
                    
            <h2 className="mt-[40px] text-[28px] md:text-[40px] text-black dark:text-white">Ingredients</h2>

            <p className="mb-3 text-sm text-black dark:text-white">Please provide all ingredients needed</p>

            <div className="flex items-start gap-[5px]">
            
            <p className="text-black dark:text-white">{currentIngredients + 1}.</p> 

            <div className="flex min-w-0 flex-1 flex-col md:flex-row md:items-start md:gap-[5px]">

        <textarea 
            className="w-full min-w-0 md:w-[300px] h-[25px] bg-white text-black resize-none mb-2"
            value={ingredients[currentIngredients]}
            onChange={(e) => {
            let currentNumOfIngredients = 0
            const newIngredientsArray = []

            while (currentNumOfIngredients < ingredients.length) {
                if (currentNumOfIngredients === currentIngredients) {
                    newIngredientsArray.push(e.target.value)
                } else {
                    newIngredientsArray.push(ingredients[currentNumOfIngredients])
                }
                currentNumOfIngredients++
            }
            setIngredients(newIngredientsArray)
            let checkIngredient = 0
            let hasEmptyIngredient = false

            while (checkIngredient < newIngredientsArray.length) {
            if (newIngredientsArray[checkIngredient].trim() === "") {
                hasEmptyIngredient = true
            }
            checkIngredient++
        }
            setIngredientsError(hasEmptyIngredient)
        }}>
        </textarea>

         {ingredientsError && (<p className="text-sm text-[#FF0000]">Don't leave ingredients blank</p>)}

        </div>
        </div>
        
        <div className="flex flex-wrap md:flex-nowrap gap-[7px] md:gap-[10px] md:ml-[15px]">

        <button 
            type="button" 
            className="mt-[10px] cursor-pointer border-0 bg-[#7E7AE6] text-sm md:text-base px-2 md:px-3 py-1 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]"
            onClick={() => {
            if (currentIngredients > 0) {
                setCurrentIngredients(currentIngredients - 1)
            }
        }}
            >
            Previous
        </button>

        <button 
            type="button" 
            className="mt-[10px] cursor-pointer border-0 bg-[#7E7AE6] text-sm md:text-base px-2 md:px-3 py-1 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]"
            onClick={() => {
            let currentNumOfIngredients = 0
            const newIngredientsArray = []

            while (currentNumOfIngredients < ingredients.length) {
                newIngredientsArray.push(ingredients[currentNumOfIngredients])
                currentNumOfIngredients++
            }
            newIngredientsArray.push("")
            setIngredients(newIngredientsArray)
            setCurrentIngredients(currentIngredients + 1)
        }}
        >
            + Add ingredient
        </button>

        <button 
            type="button" 
            className="mt-[10px] cursor-pointer border-0 bg-[#7E7AE6] text-sm md:text-base px-2 md:px-3 py-1 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]"
            onClick={() => {
            if (currentIngredients < ingredients.length - 1) {
                setCurrentIngredients(currentIngredients + 1)
            }
        }}
            >
            Next
        </button>

        <button 
            type="submit" 
            disabled={saving}
            className="ml-auto mr-16 md:mr-0 mt-[10px] cursor-pointer bg-[#7E7AE6] px-3 py-1 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]">
            {saving? "saving...": "Save recipe"}
        </button>

        {saveError && (
            <p className="text-red-500 mt-3">
                {saveError}
            </p>
        )}
        
        {saveSuccess && (
            <p className="text-green-500 mt-3">
                Recipe saved successfully!
            </p>
        )}

        </div> 
        </div>
        </div>
        </form>
        </div>
    )
}
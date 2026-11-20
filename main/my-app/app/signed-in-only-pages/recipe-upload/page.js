"use client"
import React from "react";

export default function RecipeUpload(){    

    const[uploadedImage,setUploadedImage]=React.useState()
    const[steps, setSteps]=React.useState([""])
    const[currentSteps, setCurrentSteps]=React.useState(0)
    const [ingredients, setIngredients] = React.useState([""])
    const [currentIngredients, setCurrentIngredients] = React.useState(0)
    const[imageError,setImageError]=React.useState(false)
    const[recipe,setRecipe]=React.useState("")
    const[recipeError, setRecipeError]=React.useState(false);
    const[stepsError, setStepsError] = React.useState(false)
    const[ingredientsError, setIngredientsError] = React.useState(false)

    function selectImage(event) {
        setUploadedImage(URL.createObjectURL(event.target.files[0]))
        setImageError(false)
    }

    let image
    let imageLayout

    if(uploadedImage){
        image = uploadedImage
        imageLayout = "w-[300px] h-[300px] object-cover -m-[50px] max-w-none"        
    }

    else{
        image ="/ui-buttons/upload.png"
        imageLayout = "w-[150px] h-[100px] ml-5"
    }
    
    return (

        <form onSubmit={(e) => {
            e.preventDefault();
            setRecipeError(false);
            setImageError(false)
            setStepsError(false)
            setIngredientsError(false)
            if (recipe.trim() === "") {
                setRecipeError(true);
            }
            if (!uploadedImage) {
                setImageError(true)
            }

        let stepsCounter = 0
    
        while (stepsCounter < steps.length) {
        if (steps[stepsCounter].trim() === "") {
        setStepsError(true)
        }
        stepsCounter++
    }

        let ingredientsCounter = 0

        while (ingredientsCounter < ingredients.length) {
        if (ingredients[ingredientsCounter].trim() === "") {
        setIngredientsError(true)
    }
    ingredientsCounter++
}}}>


        <div className="flex items-start gap-[200px]">
        
        <div className="w-[300px] h-[300px] bg-[#CCCCFF] dark:bg-[#37305C] p-[50px] ml-20 mt-15">

        <label htmlFor="recipeImage">
        
        <img src={image} alt="Recipe Image" className={imageLayout}/>
        
        {!uploadedImage && (<p className="text-[30px] text-white ml-12">Upload Image</p>)}

        {imageError && (<p className="text-sm text-white">Please upload a recipe image</p>)}

        </label>

        <input 
            type="file"
            className="mt-14 -ml-13"
            accept="image/*"
            id="recipeImage" 
            onChange={selectImage}
        />    

        <div>
        <div className="w-[300px] h-[10px] bg-[#CCCCFF] dark:bg-[#37305C] flex items-center p-[30px] -ml-12 mt-15">
            
            <p className="text-[20px] text-white -ml-5">Recipe Name</p>
            
            <input 
                type="text" 
                className="w-[130px] h-[30px] bg-white ml-5"
                value={recipe}
                onChange={(e) => setRecipe(e.target.value)}
            />
            </div>

            {!recipe.trim() && recipeError && (<p className="mt-1 text-sm text-white">Please enter your recipe name</p>)}
            
            </div>
            </div>

        <div className="w-[600px] h-[450px] bg-[#CCCCFF] dark:bg-[#37305C] text-white p-[50px] mt-15">
            <h1 className="text-[40px] text-white">Steps</h1>

            <p className="mb-3 text-sm text-white">Please provide all steps needed</p> 

            <div className="flex items-start gap-[5px]">

            <p>{currentSteps + 1}.</p>

        <textarea 
            className="block w-[300px] h-[25px] bg-white resize-none mb-2"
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

        {stepsError && <p className="text-sm text-white">Don't leave steps blank</p>}

        </div>

        <div className="flex gap-[10px] ml-[15px]">

        <button 
            type="button" 
            className="block mt-[10px] w-[60px] h-[25px] cursor-pointer border-0 bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]"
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
            className="block mt-[10px] w-[70px] h-[25px] cursor-pointer border-0 bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]" 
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
            className="block mt-[10px] w-[45px] h-[25px] cursor-pointer border-0 bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]"
            onClick={() => {
            if (currentSteps < steps.length - 1) {
                setCurrentSteps(currentSteps + 1)
            }
        }}
            >
            Next
        </button>

        </div>
                    
            <h2 className="mt-[40px] text-[40px] text-white">Ingredients</h2>

            <p className="mb-3 text-sm text-white">Please provide all ingredients needed</p>

            <div className="flex items-start gap-[5px]">
            
            <p>{currentIngredients + 1}.</p> 

        <textarea 
            className="block w-[300px] h-[25px] bg-white resize-none mb-2"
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

         {ingredientsError && (<p className="text-sm text-white">Don't leave ingredients blank</p>)}

        </div>
        
        <div className="flex gap-[10px] ml-[15px]">

        <button 
            type="button" 
            className="block mt-[10px] w-[60px] h-[25px] cursor-pointer border-0 bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]"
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
            className="block mt-[10px] w-[100px] h-[25px] cursor-pointer border-0 bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]"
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
            className="block mt-[10px] w-[45px] h-[25px] cursor-pointer border-0 text-center text-[12px] bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]"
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
            className="ml-auto mt-[10px] w-[100px] h-[25px] cursor-pointer bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]">
            Save recipe
        </button>

        </div> 
        </div>
        </div>
        </form>
    )
}
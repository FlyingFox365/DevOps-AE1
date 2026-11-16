"use client"
import Image from "next/image";

export default function RecipePage(){

    const steps = ["Cook The Pasta","Add The Sauce","Add Seasoning","Stir Thoroughly","Enjoy!"]

    const ingredients = ["4 Onions","500g Pasta","3 Tomatoes","200ml Water","Salt"]

    let imageLayout = "w-[250px] h-[250px] object-cover -m-[50px] max-w-none"

    let stepsCounter = 0
    const stepsList = []

    while (stepsCounter < steps.length) {
        stepsList.push(
            <p key={stepsCounter + 1} className="w-[320px]"> 
            {stepsCounter + 1}. {steps[stepsCounter]}</p>
        )
        stepsCounter++
    }

    let ingredientsCounter = 0
    const ingredientsList = []

    while (ingredientsCounter < ingredients.length) {
        ingredientsList.push(
            <p key={ingredientsCounter + 1} className="w-[320px]"> 
            {ingredientsCounter + 1}. {ingredients[ingredientsCounter]}</p>
        )
        ingredientsCounter++
    }

    return (
        <div className="flex items-start gap-[200px]">

        <div>

        <div className="w-[250px] h-[250px] bg-gray-300 p-[50px] ml-20 mt-15">

        <img src="/placeholder-items/pasta.png" alt="Recipe Image" className={imageLayout}/>

        </div>

        <h1 className="text-[30px] text-black ml-[80px] mt-5">Comments</h1>

        <div className="flex items-start gap-[5px]">

        <Image
            src="/placeholder-items/profile.svg"
            alt="Guest Profile Icon"
            width={30}
            height={30}
            className="ml-[70px]"
        />

        <textarea
            className="w-[230px] h-[30px] resize-none mt-[5px]"
            placeholder="Write a comment..."
        >
        </textarea>

        </div>
        </div>

        <div className="w-[600px] h-[450px] p-[50px] mt-5">

        <div className="flex items-start gap-[100px] -mt-[20px]">

        <div className="w-[200px]">

        <h1 className="text-[40px] text-black -translate-x-[100px]">Steps</h1>

        <div className="-translate-x-[100px]">
        
        {stepsList}
        
        </div>

        </div>
        
        <div className="w-[200px]">

        <h2 className="text-[40px] text-black">Ingredients</h2>

        {ingredientsList}

        </div>
        </div>
        </div>
        </div>
    )
}
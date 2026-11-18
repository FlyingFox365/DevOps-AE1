"use client"
import React from "react";

export default function RecipePage(){

    const steps = ["Cook The Pasta","Add The Sauce","Add Seasoning","Stir Thoroughly","Enjoy!"]

    const ingredients = ["4 Onions","500g Pasta","3 Tomatoes","200ml Water","Salt"]

    const [comment,setComment]=React.useState("")

    const [comments, setComments] = React.useState([])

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

    let commentsCounter = 0
    const commentsList = []

    while (commentsCounter < comments.length) {
        commentsList.push(
            <div key={commentsCounter + 1} className="flex items-start gap-[5px]">

            <img
                src="/placeholder-items/profile.svg"
                alt="Guest Profile Icon"
                className="w-[30px] h-[30px]"
            />

            <p className="w-[280px] mb-[10px]"> 
            {comments[commentsCounter]}</p>
            </div>
        )
        commentsCounter++
    }

    return (
        <div className="flex items-start gap-[200px]">

        <div>

        <div className="w-[250px] h-[250px] bg-gray-300 p-[50px] ml-20 mt-15">

        <img src="/placeholder-items/pasta.png" alt="Recipe Image" className={imageLayout}/>

        </div>

        <h1 className="text-[30px] text-black ml-[80px] mt-5">Comments</h1>

        <form onSubmit={(e) => {
            e.preventDefault()
            let commentsCounter = 0
            const newCommentsArray = []

            while (commentsCounter < comments.length) {
                newCommentsArray.push(comments[commentsCounter])
                commentsCounter++
            }

            newCommentsArray.push(comment)
            setComments(newCommentsArray)
            setComment("")
        }}>

        <textarea
            className="w-[230px] h-[30px] resize-none mt-[5px] ml-[80px]"
            placeholder="Write a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
        >
        </textarea>

        <button
            type="submit"
            className="-translate-y-[10px]"
        >
            Send
        </button>

        </form>
        
        <div className="ml-[70px]">
        {commentsList}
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
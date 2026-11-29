"use client"
import React from "react";
import { useParams } from "next/navigation";

export default function RecipePage() {
    const params = useParams();
    const recipeID = params.recipeID;

    const steps = ["Cook The Pasta","Add The Sauce","Add Seasoning","Stir Thoroughly","Enjoy!"]
    const ingredients = ["4 Onions","500g Pasta","3 Tomatoes","200ml Water","Salt"]
    const [comment,setComment]=React.useState("")
    const [comments, setComments] = React.useState([])
    const [currentSelectedComment, setCurrentSelectedComment] = React.useState("")
    const [currentlyEditing, setCurrentlyEditing] = React.useState("")
    const [commentError, setCommentError] = React.useState(false)
    const [editedCommentError, setEditedCommentError] = React.useState(false)
    const [like, setLike] = React.useState(false)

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
        const commentIndex = commentsCounter
        if (currentSelectedComment === commentsCounter){
            commentsList.push(
            <div key={commentsCounter + 1} className="flex items-start gap-[5px]">

            <img
                src="/placeholder-items/profile.svg"
                alt="Guest Profile Icon"
                className="w-[30px] h-[30px]"
            />

            <div>

            <textarea
                className="w-[280px] h-[30px] resize-none"
                value={currentlyEditing}
                onChange={(e) => {setCurrentlyEditing(e.target.value)

                if (e.target.value.trim() !== "") {
                    setEditedCommentError(false)
                }
            }}
            />

            <div className="flex gap-[20px]">

            <button
                type="button"
                onClick={() => {
                setEditedCommentError(false)

                if (currentlyEditing.trim() === "") {
                    setEditedCommentError(true)
                    return
                }
                
                let editedCommentCounter = 0
                const editedCommentsList = []

                while (editedCommentCounter < comments.length) {
                    if (editedCommentCounter === currentSelectedComment) {
                            editedCommentsList.push(currentlyEditing)
                        } else {
                            editedCommentsList.push(comments[editedCommentCounter])
                        }
                        editedCommentCounter++
                    }

                    setComments(editedCommentsList)
                    setCurrentSelectedComment("")
                }}
            >
                Save
            </button>

            <button
                type="button"
                onClick={() => {
                setCurrentSelectedComment("")
                setCurrentlyEditing("")
                setEditedCommentError(false)
            }}
        >
            Cancel
        </button>

            </div>

            {editedCommentError && (<p className="text-sm text-[#FF0000]">Please enter a comment before saving</p>)}

            </div>

            </div>
        )
    } else {
        commentsList.push(
        <div key={commentsCounter + 1} className="flex items-start gap-[5px]">

            <img
                src="/placeholder-items/profile.svg"
                alt="Guest Profile Icon"
                className="w-[30px] h-[30px]"
            />

            <div>

            <p className="w-[280px] mb-[10px]"> 
            {comments[commentsCounter]}</p>

            <div className="flex gap-[20px]">

            <button
                type="button"
                onClick={() => {
                setCurrentSelectedComment(commentIndex)
                setCurrentlyEditing(comments[commentIndex])
            }}
            >
                Edit
            </button>

            <button
                type="button"
                className="translate-x-[10px]"
                onClick={() => {
                let removeCounter = 0
                const remainingComments = []

                while (removeCounter < comments.length) {
                    if (removeCounter !== commentIndex) {
                        remainingComments.push(comments[removeCounter])
                    }
                    removeCounter++
                }
                setComments(remainingComments)
            }}
        >
            Remove
        </button>
        </div>
        </div>

        </div>
        )
    }
        commentsCounter++
    }

    let heartIcon

    if (like === true) {
        heartIcon = "/ui-buttons/red-heart-icon.svg"
    } else {
    heartIcon = "/ui-buttons/heart-icon.svg"
}

    return (
        <div className="items-center justify-center flex-col bg-[#D9D9D9] dark:bg-[#121212] p-10">

        <div className="rounded-xl bg-[#CCCCFF] dark:bg-[#37305C] text-center h-full flex-col border-2 border-white">

        <div className="flex items-start gap-[200px]">

        <div className="w-[355px]">

        <div className="w-[250px] h-[250px] bg-gray-300 p-[50px] ml-20 mt-15">

        <img src="/placeholder-items/pasta.png" alt="Recipe Image" className={imageLayout}/>

        </div>

        <h1 className="text-[30px] text-white ml-[80px] mt-5">Pasta</h1>

        <h1 className="text-[30px] text-white ml-[80px] mt-5">Comments</h1>

        <div className="rounded-xl bg-[#7E7AE6] dark:bg-[#D911CB] text-center h-full flex-col border-2 border-white">

        <form onSubmit={(e) => {
            e.preventDefault()
            setCommentError(false)

            if (comment.trim() === "") {
                setCommentError(true)
                return
            }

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
            onChange={(e) => {setComment(e.target.value)

            if (e.target.value.trim() !== "") {
                setCommentError(false)
            }
        }}
        >
        </textarea>

        <button
            type="submit"
            className="-translate-y-[10px]"
        >
            Send
        </button>

        {commentError && (<p className="ml-[80px] text-sm text-[#FF0000]">Please don't leave the comment blank</p>)}

        </form>

        </div>
        
        
        <div className="ml-[70px] space-y-[25px] pb-[30px]">
        {commentsList}
        </div>
        
        </div>

        <div className="w-[600px] h-[450px] p-[50px] mt-5">

        <div className="flex items-start gap-[50px] -mt-[20px]">

        <div className="w-[200px]">

        <h1 className="text-[40px] text-white -translate-x-[100px]">Steps</h1>

        <div className="-translate-x-[100px]">
        
        {stepsList}
        
        </div>

        </div>
        
        <div className="w-[200px]">

        <h2 className="text-[40px] text-white">Ingredients</h2>

        <button
            type="button"
            className="translate-x-[250px] -translate-y-[90px]"
            onClick={() => {
                setLike(!like);
            }}
        >

        <img
            src={heartIcon}
            alt="Like Button"
            className="w-[70px] h-[70px]"
        />
        </button>

        <div className="-translate-y-[80px]">
            {ingredientsList}
        </div>

        </div>
        </div>
        </div>
        </div>
        </div>
        </div>
    )
}
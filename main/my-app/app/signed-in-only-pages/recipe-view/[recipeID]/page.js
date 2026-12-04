"use client"
import React from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";

export default function RecipePage() {

    const { data: session, status } = useSession();
    
    const [username, setUsername] = useState("");
    const [theme, setTheme] = useState("light");
    
    const [recipeDetails, setRecipeDetails] = useState([]);
    const [recipeIngredients, setRecipeIngredients] = useState([]);
    const [recipeSteps, setRecipeSteps] = useState([]);
    const [recipePromiseWait, setRecipePromiseWait] = useState(true);
    const [sortOrder, setSortOrder] = useState(["title", "ASC"]);
    
    const params = useParams();
    const recipeID = params.recipeID;

    const ingredients = ["4 Onions","500g Pasta","3 Tomatoes","200ml Water","Salt"]
    const [comment,setComment]=React.useState("")
    const [comments, setComments] = React.useState([])
    const [currentSelectedComment, setCurrentSelectedComment] = React.useState("")
    const [currentlyEditing, setCurrentlyEditing] = React.useState("")
    const [commentError, setCommentError] = React.useState(false)
    const [editedCommentError, setEditedCommentError] = React.useState(false)
    const [like, setLike] = React.useState(false)
    const [fav, setFav] = React.useState(false)

    const isLoggedIn = !!session;


    useEffect(() => {

    async function getRecipes() {
        try {
                const response = await fetch(
                `/api/getRecipeById?id=${encodeURIComponent(recipeID)}`
                );

                const data = await response.json();

                if (!response.ok) {
                throw new Error(data.error);
                }

                setRecipeDetails(data.RecipeDetails[0]);
                setRecipeIngredients(data.Ingredients);
                setRecipeSteps(data.Steps);
        } catch (error) {
                console.error("Failed to retrieve recipes:", error);
        } finally {
                setRecipePromiseWait(false);
        }
    }

        getRecipes();
    }, [recipeID]);

    let imageLayout = "w-[250px] h-[250px] object-cover -m-[50px] max-w-none"

    const stepsList = recipeSteps.map((step, index) => (
        <p key={index} className="text-black dark:text-white">
            {index + 1}. {step.instruction}
        </p>
    ));

    const ingredientList = recipeIngredients.map((ingredient, index) => (
        <div key={index} className="flex items-start gap-20">
            <p className="text-black dark:text-white">{ingredient.name}</p>
            <p className="relative right-10 text-black dark:text-white">{ingredient.quantity}</p>
        </div>
    ));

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

            {editedCommentError && (<p className="text-sm text-[#FF0000] -ml-[50px]">Please enter a comment before saving</p>)}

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

            <p className="w-[280px] mb-[10px] text-left break-words"> 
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
        heartIcon = "/ui-buttons/likeFavIcons/mainLikeFilled.png"
    } else {
    heartIcon = "/ui-buttons/likeFavIcons/mainLike.png"
    }

    let favIcon

    if (fav === true) {
        favIcon = "/ui-buttons/likeFavIcons/FavFilled.png"
    } else {
    favIcon = "/ui-buttons/likeFavIcons/Fav.png"
}

    return (
        <div className="items-center justify-center flex-col bg-[#D9D9D9] dark:bg-[#121212] p-10">

        <div className="rounded-xl bg-[#CCCCFF] dark:bg-[#37305C] text-center h-full flex-col border-2 border-white">

        <div className="flex items-start gap-[10]">

        <div className="">

        <h1 className="text-[30px] text-black dark:text-white mt-5 ml-[30px]">{recipeDetails?.title}</h1>

        <div className="w-[250px] h-[250px] bg-[#CCCCFF] dark:bg-[#37305C] p-[50px] ml-20">

        <img src="/placeholder-items/pasta.png" alt="Recipe Image" className={imageLayout}/>

        </div>

        <h1 className="text-[30px] text-black dark:text-white mt-5 -ml-[80px]">Comments</h1>

        <div className="w-[300px] ml-20 rounded-xl bg-[#7E7AE6] dark:bg-[#D911CB] text-center h-full flex-col border-2 border-white">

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
            className="w-[230px] h-[30px] resize-none mt-[5px] -ml-[10px]"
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
            className="ml-[10px] -translate-y-[10px]"
        >
            Send
        </button>

        </form>

        </div>

        {commentError && (<p className="ml-[50px] text-sm text-[#FF0000]">Please don't leave the comment blank</p>)}
        
        <div className="ml-[70px] space-y-[25px] pb-[30px] mt-[15px]">
        {commentsList}
        </div>
        
        </div>

        <div className="w-full flex justify-center mt-10 p-5">

    <div className="flex justify-center items-start gap-20">

        <div className="flex flex-col items-start text-left gap-2">

            <h1 className="text-[40px] text-black dark:text-white">Steps</h1>

            {stepsList}

        </div>

        <div className="flex flex-col items-start gap-2">

            <div className="w-full flex justify-between items-center">

                <h2 className="text-[40px] text-black dark:text-white">Ingredients</h2>

                {isLoggedIn && (

                <div className="absolute top-50 right-30">

                    <button
                        type="button"
                        onClick={() => setLike(!like)}
                    >
                        <img
                            src={heartIcon}
                            alt="Like Button"
                            className="w-[50px] h-[50px]"
                        />
                    </button>

                    <button
                        type="button"
                        onClick={() => setFav(!fav)}
                    >
                        <img
                            src={favIcon}
                            alt="Favourite Button"
                            className="w-[50px] h-[50px]"
                        />
                    </button>

                </div>

                )}

            </div>

            {ingredientList}

        </div>
        </div>
        </div>
        </div>
        </div>
        </div>
    )
}
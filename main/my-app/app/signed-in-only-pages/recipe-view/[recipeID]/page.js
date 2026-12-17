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

    const [comment,setComment]=React.useState("")
    const [comments, setComments] = React.useState([])
    const [currentSelectedComment, setCurrentSelectedComment] = React.useState("")
    const [currentlyEditing, setCurrentlyEditing] = React.useState("")
    const [commentError, setCommentError] = React.useState(false)
    const [editedCommentError, setEditedCommentError] = React.useState(false)
    const [like, setLike] = React.useState(false)
    const [fav, setFav] = React.useState(false)
    const [dBcomments, setDBComments] = React.useState([])

    const isLoggedIn = !!session;


    useEffect(() => {
        if (session?.user) {
            setUsername(session.user.username);
            setTheme(session.user.theme);

        }
    }, [session]);

    useEffect(() => {

    async function checkLikeAndFavourite() {
        try {
            const likeResponse = await fetch(`/api/checkLike?email=${encodeURIComponent(session.user.email)}&recipeId=${recipeID}`);

            const likeData = await likeResponse.json();

            setLike(likeData.liked);

            const favouriteResponse = await fetch(`/api/checkFavourite?email=${encodeURIComponent(session.user.email)}&recipeId=${recipeID}`);

            const favouriteData = await favouriteResponse.json();

            setFav(favouriteData.favourited);
        } catch(err) {
            console.error(err)
        }
    }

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

    async function getComments() {
        try {
                const response = await fetch(
                `/api/getCommentsByRecipeId?id=${encodeURIComponent(recipeID)}`
                );

                const data = await response.json();

                if (!response.ok) {
                throw new Error(data.error);
                }

                setDBComments(data.Comments);
        } catch (error) {
                console.error("Failed to retrieve comments:", error);
        } finally {
                setRecipePromiseWait(false);
        }
    }

    getRecipes();
    getComments();
    if (status ==="authenticated" && session?.user?.email) {
        checkLikeAndFavourite();
    }
    }, [recipeID, session, status]);

    async function handleLike() {
        if (!session?.user?.email) return;

        try {
            if (!like) {
                const response =  await fetch(
                    `/api/addLike?email=${encodeURIComponent(session.user.email)}&recipeId=${recipeID}`,
                    {
                        method: "POST"
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to add like")
                }

                setLike(true);
            } else {
                const response =  await fetch(
                    `/api/addLike?email=${encodeURIComponent(session.user.email)}&recipeId=${recipeID}`,
                    {
                        method: "DELETE"
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to remove like")
                }

                setLike(false);
            }
        } catch (err) {
            console.error(err)
        }
    }

    async function handleFavourite() {
        if (!session?.user?.email) return;

        try {
            if (!fav) {
                const response =  await fetch(
                    `/api/addFavourites?email=${encodeURIComponent(session.user.email)}&recipeId=${recipeID}`,
                    {
                        method: "POST"
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to add favourite")
                }

                setFav(true);
            } else {
                const response =  await fetch(
                    `/api/addFavourites?email=${encodeURIComponent(session.user.email)}&recipeId=${recipeID}`,
                    {
                        method: "DELETE"
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to remove favourite")
                }

                setFav(false);
            }
        } catch (err) {
            console.error(err)
        }
    }

    let imageLayout = "w-[250px] h-[250px] object-cover max-w-none -ml-[50px]"

    const stepsList = recipeSteps.map((step, index) => (
        <p key={index} className="text-black dark:text-white">
            {index + 1}. {step.instruction}
        </p>
    ));

    const ingredientList = recipeIngredients.map((ingredient, index) => (
        <div key={index} className="grid grid-cols-2 gap-20 w-full">
            <p className="text-black dark:text-white text-left">{ingredient.name}</p>
            <p className="text-black dark:text-white text-left">{ingredient.quantity}</p>
        </div>
    ));

    let commentsCounter = 0
    const commentsList = []

    while (commentsCounter < dBcomments.length) {
        const commentIndex = commentsCounter
        if (currentSelectedComment === commentsCounter){
            commentsList.push(
            <div key={commentsCounter} className="flex items-start gap-[5px]">

            <img
                src="/placeholder-items/profile.svg"
                alt="Guest Profile Icon"
                className="w-[30px] h-[30px]"
            />
            <p>{dBcomments[commentsCounter]?.username}</p>

            <div>

            {/* <textarea
                className="w-[220px] md:w-[280px] h-[30px] resize-none"
                value={currentlyEditing}
                onChange={(e) => {setCurrentlyEditing(e.target.value)

                if (e.target.value.trim() !== "") {
                    setEditedCommentError(false)
                }
            }}
            /> */}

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
        <div key={commentsCounter + 1} className="flex items-start gap-[5px] w-[260px] md:w-[300px] md:ml-3 rounded-xl bg-[#7E7AE6] dark:bg-[#D911CB] border-2 border-white p-3">

            <img
                src="/placeholder-items/profile.svg"
                alt="Guest Profile Icon"
                className="w-[30px] h-[30px]"
            />

            <div>

            <p className="w-[240px] md:w-[280px] mb-[10px] text-left break-words"> 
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
        favIcon = "/ui-buttons/likeFavIcons/favFilled.png"
    } else {
    favIcon = "/ui-buttons/likeFavIcons/fav.png"
}

    return (
        <div className="flex flex-col items-center justify-center bg-[#D9D9D9] dark:bg-[#121212] md:p-10">

        <div className="rounded-xl md:w-full bg-[#CCCCFF] dark:bg-[#37305C] text-center h-full flex-col border-2 border-white">

        <div className="flex flex-col md:flex-row items-center md:items-start">

        <div className="contents md:block">

        <div className="relative order-1 md:order-none w-[250px] h-[250px] bg-[#CCCCFF] dark:bg-[#37305C] p-[50px] ml-0 md:ml-20">

        {isLoggedIn && (

                <div className="absolute top-0 -right-3 flex gap-2 md:hidden">

                    <button
                        type="button"
                        className="translate-x-2"
                        onClick={handleLike}
                    >
                        <img
                            src={heartIcon}
                            alt="Like Button"
                            className="w-[50px] h-[50px]"
                        />
                    </button>

                    <button
                        type="button"
                        onClick={handleFavourite}
                    >
                        <img
                            src={favIcon}
                            alt="Favourite Button"
                            className="w-[50px] h-[50px]"
                        />
                    </button>

                </div>

                )}
               
        <img src="/placeholder-items/pasta.png" alt="Recipe Image" className={imageLayout}/>

        </div>

        <h1 className="order-2 md:order-none text-[24px] md:text-[30px] text-black dark:text-white mt-12 md:mt-15 ml-0 md:-ml-[80px]">{recipeDetails?.title}</h1>

        {isLoggedIn && ( 
            <>

        <h1 className="order-4 md:order-none text-[24px] md:text-[30px] text-black dark:text-white mt-5 ml-0 md:-ml-[80px]">Comments</h1>

        <div className="order-5 md:order-none w-[260px] md:w-[300px] ml-0 md:ml-20 rounded-xl bg-[#7E7AE6] dark:bg-[#D911CB] text-center h-full flex-col border-2 border-white">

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
            className="w-[230px] h-[30px] resize-none mt-[5px]"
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
            className="ml-[10px] md:-translate-y-[10px]"
        >
            Send
        </button>

        </form>

        </div>

        {commentError && (<p className="order-6 md:order-none ml-0 md:ml-[20px] text-sm text-[#FF0000]">Please don't leave the comment blank</p>)}
        
        <div className="order-7 md:order-none ml-0 md:ml-[70px] space-y-[25px] pb-[30px] mt-[15px]">
        {commentsList}
        </div>
        </>
        )}
        </div>

        <div className="order-3 md:order-none w-full flex justify-center mt-10 p-5">

    <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-10 md:gap-20">

        <div className="flex flex-col items-start text-left gap-2">

            <h1 className="text-[28px] md:text-[40px] text-black dark:text-white">Steps</h1>

            {stepsList}

        </div>

        <div className="flex flex-col items-start gap-2 -ml-8 md:ml-0">

            <div className="w-full flex justify-between items-center">

                <h2 className="text-[28px] md:text-[40px] text-black dark:text-white">Ingredients</h2>

                {isLoggedIn && (

                <div className="hidden md:flex md:absolute md:top-50 md:right-30">

                    <button
                        type="button"
                        onClick={handleLike}
                    >
                        <img
                            src={heartIcon}
                            alt="Like Button"
                            className="w-[50px] h-[50px]"
                        />
                    </button>

                    <button
                        type="button"
                        onClick={() => setFav(handleFavourite)}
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
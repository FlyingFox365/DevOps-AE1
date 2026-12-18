"use client"
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";

export default function RecipePage() {

    const { data: session, status } = useSession();

    const [username, setUsername] = useState("");
    const [recipeDetails, setRecipeDetails] = useState([]);
    const [recipeIngredients, setRecipeIngredients] = useState([]);
    const [recipeSteps, setRecipeSteps] = useState([]);
    const [recipePromiseWait, setRecipePromiseWait] = useState(true);

    const params = useParams();
    const recipeID = params.recipeID;

    const [recipeImage, setRecipeImage] = useState(null);
    const [comment, setComment] = useState("");
    const [currentlyEditing, setCurrentlyEditing] = useState("");
    const [commentError, setCommentError] = useState(false);
    const [editedCommentError, setEditedCommentError] = useState(false);
    const [like, setLike] = useState(false);
    const [fav, setFav] = useState(false);
    const [dBcomments, setDBComments] = useState([]);
    const [editedComment, setEditedComment] = useState("");

    const isLoggedIn = !!session;

    useEffect(() => {
        if (session?.user) {
            setUsername(session.user.username);
        }
    }, [session]);

    useEffect(() => {

        async function checkLikeAndFavourite() {
            try {
                const likeResponse = await fetch(
                    `/api/checkLike?email=${encodeURIComponent(session.user.email)}&recipeId=${recipeID}`
                );

                const likeData = await likeResponse.json();
                setLike(likeData.liked);

                const favouriteResponse = await fetch(
                    `/api/checkFavourite?email=${encodeURIComponent(session.user.email)}&recipeId=${recipeID}`
                );

                const favouriteData = await favouriteResponse.json();
                setFav(favouriteData.favourited);

            } catch (err) {
                console.error(err);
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
                    `/api/getCommentsByRecipeId?recipeId=${encodeURIComponent(recipeID)}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error);
                }

                setDBComments(data.Comments);

            } catch (error) {
                console.error("Failed to retrieve comments:", error);
            }
        }

        if (!recipeID) return;

        getRecipes();
        getComments();

        if (status === "authenticated" && session?.user?.email) {
            checkLikeAndFavourite();
        }

    }, [recipeID, session, status]);

    useEffect(() => {
        if (!recipeID) return;

        let cancelled = false;

        async function getRecipeImage() {
            try {
                setRecipeImage(null);

                const response = await fetch(
                    `/api/getImageByRecipeId?id=${recipeID}`
                );

                if (response.status === 404) {
                    return;
                }

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error);
                }

                if (!cancelled) {
                    setRecipeImage(data.image);
                }

            } catch (err) {
                console.error("Failed to retrieve recipe image:", err);
            }
        }

        getRecipeImage();

        return () => {
            cancelled = true;
        };
    }, [recipeID]);

    async function handleLike() {
        if (!session?.user?.email) return;

        try {
            if (!like) {
                const response = await fetch(
                    `/api/addLike?email=${encodeURIComponent(session.user.email)}&recipeId=${recipeID}`,
                    { method: "POST" }
                );

                if (!response.ok) {
                    throw new Error("Failed to add like");
                }

                setLike(true);

            } else {
                const response = await fetch(
                    `/api/addLike?email=${encodeURIComponent(session.user.email)}&recipeId=${recipeID}`,
                    { method: "DELETE" }
                );

                if (!response.ok) {
                    throw new Error("Failed to remove like");
                }

                setLike(false);
            }

        } catch (err) {
            console.error(err);
        }
    }

    async function handleFavourite() {
        if (!session?.user?.email) return;

        try {
            if (!fav) {
                const response = await fetch(
                    `/api/addFavourites?email=${encodeURIComponent(session.user.email)}&recipeId=${recipeID}`,
                    { method: "POST" }
                );

                if (!response.ok) {
                    throw new Error("Failed to add favourite");
                }

                setFav(true);

            } else {
                const response = await fetch(
                    `/api/addFavourites?email=${encodeURIComponent(session.user.email)}&recipeId=${recipeID}`,
                    { method: "DELETE" }
                );

                if (!response.ok) {
                    throw new Error("Failed to remove favourite");
                }

                setFav(false);
            }

        } catch (err) {
            console.error(err);
        }
    }

    async function handleAddComment() {
        if (!session?.user?.email || !comment.trim()) return;

        try {
            const response = await fetch(
                `/api/addComment?email=${encodeURIComponent(session.user.email)}&recipeId=${encodeURIComponent(recipeID)}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        body: comment,
                        is_hidden: false
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to add comment");
            }

            setComment("");

            const commentsResponse = await fetch(
                `/api/getCommentsByRecipeId?recipeId=${encodeURIComponent(recipeID)}`
            );

            const commentsData = await commentsResponse.json();

            if (!commentsResponse.ok) {
                throw new Error(commentsData.error);
            }

            setDBComments(commentsData.Comments);

        } catch (err) {
            console.error("Failed to add comment:", err);
        }
    }

    async function handleEditComment(commentId) {
        if (!editedComment.trim()) {
            setEditedCommentError(true);
            return;
        }

        try {
            const response = await fetch(
                `/api/editComment?commentId=${encodeURIComponent(commentId)}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        body: editedComment,
                        is_hidden: false
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to edit comment");
            }

            setDBComments(prev =>
                prev.map(comment =>
                    String(comment.id) === String(commentId)
                        ? { ...comment, body: editedComment }
                        : comment
                )
            );

            setCurrentlyEditing("");
            setEditedComment("");
            setEditedCommentError(false);

        } catch (err) {
            console.error("Failed to edit comment:", err);
        }
    }

    async function handleDeleteComment(commentId) {
        try {
            const response = await fetch(
                `/api/deleteComment?commentId=${encodeURIComponent(commentId)}`,
                { method: "DELETE" }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to delete comment");
            }

            setDBComments(prev =>
                prev.filter(comment =>
                    String(comment.id) !== String(commentId)
                )
            );

            if (String(currentlyEditing) === String(commentId)) {
                setCurrentlyEditing("");
                setEditedComment("");
            }

        } catch (err) {
            console.error("Failed to delete comment:", err);
        }
    }

    const imageLayout = "w-[250px] h-[250px] object-cover max-w-none -ml-[50px]";

    const stepsList = recipeSteps.map((step, index) => (
        <p key={index} className="text-black dark:text-white">
            {index + 1}. {step.instruction}
        </p>
    ));

    const ingredientList = recipeIngredients.map((ingredient, index) => (
        <div key={index} className="grid grid-cols-2 gap-20 w-full">
            <p className="text-black dark:text-white text-left">
                {ingredient.name}
            </p>
            <p className="text-black dark:text-white text-left">
                {ingredient.quantity}
            </p>
        </div>
    ));

    const commentsList = dBcomments.map((comment, index) => (
        <div
            key={comment.id || index}
            className="flex items-start gap-[5px] w-[260px] md:w-[300px] md:ml-3 rounded-xl bg-[#D9D9D9] dark:bg-[#121212] text-center border-2 border-white p-5 flex flex-col items-center justify-between relative"
        >
            <img
                src="/placeholder-items/profile.svg"
                alt="Guest Profile Icon"
                className="w-[30px] h-[30px]"
            />

            <div className="w-full min-w-0">

                {String(currentlyEditing) === String(comment.id) ? (
                    <div>
                        <textarea
                            className="w-full min-h-[60px] resize-y rounded-lg p-2 text-black"
                            value={editedComment}
                            maxLength={30}
                            onChange={(e) => {
                                setEditedComment(e.target.value);
                                setEditedCommentError(false);
                            }}
                        />

                        {editedCommentError && (
                            <p className="text-red-200 text-sm">
                                Comment cannot be blank.
                            </p>
                        )}

                        <div className="flex gap-2 mt-2">
                            <button
                                type="button"
                                className="bg-green-600 hover:bg-green-700 text-white text-sm px-3 py-1.5 rounded-lg"
                                onClick={() => handleEditComment(comment.id)}
                            >
                                Save
                            </button>

                            <button
                                type="button"
                                className="bg-gray-500 hover:bg-gray-600 text-white text-sm px-3 py-1.5 rounded-lg"
                                onClick={() => {
                                    setCurrentlyEditing("");
                                    setEditedComment("");
                                    setEditedCommentError(false);
                                }}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <p className="text-sm text-white text-left">
                            {comment.username}
                        </p>
                        <p className="w-full mb-[10px] text-left break-words text-black dark:text-white">
                            {comment.body}
                        </p>

                    </>
                    
                )}

                

                {isLoggedIn && username === comment.username && (
                    <div className="flex gap-2 mt-3">

                        <button
                            type="button"
                            className="flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                            onClick={() => {
                                setCurrentlyEditing(comment.id);
                                setEditedComment(comment.body);
                                setEditedCommentError(false);
                            }}
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                            onClick={() => handleDeleteComment(comment.id)}
                        >
                            Delete
                        </button>

                    </div>
                )}

            </div>
        </div>
    ));

    const heartIcon = like
        ? "/ui-buttons/likeFavIcons/mainLikeFilled.png"
        : "/ui-buttons/likeFavIcons/mainLike.png";

    const favIcon = fav
        ? "/ui-buttons/likeFavIcons/favFilled.png"
        : "/ui-buttons/likeFavIcons/fav.png";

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

                            <img
                                
            src={recipeImage} 
           
                                alt="Recipe Image"
           
                                className={imageLayout}
        
                            />

                        </div>

                        <h1 className="order-2 md:order-none text-[24px] md:text-[30px] text-black dark:text-white mt-12 md:mt-15 ml-0 md:-ml-[80px]">
                            {recipeDetails?.title}
                        </h1>

                        {isLoggedIn && (
                            <>

                                <h1 className="order-4 md:order-none text-[24px] md:text-[30px] text-black dark:text-white mt-5 ml-0 md:-ml-[80px]">
                                    Comments
                                </h1>

                                <div className="order-5 md:order-none w-[260px] md:w-[300px] ml-0 md:ml-20 rounded-xl bg-[#7E7AE6] dark:bg-[#D911CB] text-center h-full flex-col border-2 border-white">

                                    <form onSubmit={(e) => {
                                        e.preventDefault();
                                        setCommentError(false);

                                        if (comment.trim() === "" || comment.length > 30) {
                                            setCommentError(true);
                                            return;
                                        }

                                        handleAddComment();
                                    }}>

                                        <textarea
                                            className="w-[230px] h-[30px] resize-none mt-[5px]"
                                            placeholder="Write a comment... (30 Character Maximum)"
                                            value={comment}
                                            maxLength={30}
                                            onChange={(e) => {
                                                setComment(e.target.value);

                                                if (e.target.value.trim() !== "") {
                                                    setCommentError(false);
                                                }
                                            }}
                                        />

                                        <button
                                            type="submit"
                                            className="ml-[10px] md:-translate-y-[10px]"
                                        >
                                            Send
                                        </button>

                                    </form>

                                </div>

                                {commentError && (
                                    <p className="order-6 md:order-none ml-0 md:ml-[20px] text-sm text-[#FF0000]">
                                        Please enter a comment of up to 30 characters.
                                    </p>
                                )}

                                <div className="order-7 md:order-none ml-0 md:ml-[70px] space-y-[25px] mt-[15px]">
                                    {commentsList}
                                </div>

                            </>
                        )}

                    </div>

                    <div className="order-3 md:order-none w-full flex justify-center mt-10 p-5">

                        <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-10 md:gap-20">

                            <div className="flex flex-col items-start text-left gap-2">

                                <h1 className="text-[28px] md:text-[40px] text-black dark:text-white">
                                    Steps
                                </h1>

                                {stepsList}

                            </div>

                            <div className="flex flex-col items-start gap-2 -ml-8 md:ml-0">

                                <div className="w-full flex justify-between items-center">

                                    <h2 className="text-[28px] md:text-[40px] text-black dark:text-white">
                                        Ingredients
                                    </h2>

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

                                </div>

                                {ingredientList}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}
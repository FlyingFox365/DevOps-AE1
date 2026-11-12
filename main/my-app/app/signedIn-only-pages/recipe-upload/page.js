"use client"
import React from "react";

export default function RecipeUpload(){    

    const[uploadedImage,setUploadedImage]=React.useState()

    function selectImage(event) {
        setUploadedImage(URL.createObjectURL(event.target.files[0]))
    }

     let image
     let imageLayout

    if(uploadedImage){
        image = uploadedImage
        imageLayout = "w-[300px] h-[300px] object-cover -m-[50px] max-w-none"        
    }

    else{
        image ="/upload-icons/upload-icon.svg"
        imageLayout = "w-[150px] h-[100px] ml-5"
    }
    
    return ( 
        <div className="flex items-start gap-[200px]">
        
        <div className="w-[300px] h-[300px] bg-gray-300 p-[50px] ml-20 mt-15">

        <label htmlFor="recipeImage">
        
        <img src={image} alt="Recipe Image" className={imageLayout}/>
        
        {!uploadedImage && (<p className="text-[30px] text-black ml-12">Upload Image</p>)}

        </label>

        <input 
            type="file"
            className="mt-14 -ml-13"
            accept="image/*"
            id="recipeImage" 
            onChange={selectImage}
        />    
    
        <div className="w-[300px] h-[10px] bg-gray-300 flex items-center p-[30px] -ml-12 mt-15">
            
            <p className="text-[20px] text-black -ml-5">Recipe Name</p>
            
            <input 
                type="text" 
                className="w-[130px] h-[30px] bg-white ml-5" 
            />

            </div>
            </div>

        <div className="w-[600px] h-[450px] bg-gray-300 p-[50px] mt-15">
            <h1 className="text-[40px] text-black">Steps</h1>

            <p className="mb-3 text-sm text-[#666]">Please provide all steps needed</p> 

        <textarea className="block w-[300px] h-[25px] bg-white resize-none mb-2"></textarea>

        <div className="flex gap-[10px]">

        <button 
            type="button" 
            className="block mt-[10px] w-[60px] h-[25px] cursor-pointer border-0 bg-white text-center text-[12px] hover:bg-gray-400">
            Previous
        </button>

        <button
            type="button"
            className="block mt-[10px] w-[70px] h-[25px] cursor-pointer border-0 bg-white text-center text-[12px] hover:bg-gray-400" >
            + Add step
        </button>

        <button 
            type="button" 
            className="block mt-[10px] w-[45px] h-[25px] cursor-pointer border-0 bg-white text-center text-[12px] hover:bg-gray-400">
            Next
        </button>

        </div>
                    
            <h2 className="mt-[40px] text-[40px] text-black">Ingredients</h2>

            <p className="mb-3 text-sm text-[#666]">Please provide all ingredients needed</p> 

        <textarea className="block w-[300px] h-[25px] bg-white resize-none mb-2"></textarea>

        <div className="flex gap-[10px]">

        <button 
            type="button" 
            className="block mt-[10px] w-[60px] h-[25px] cursor-pointer border-0 bg-white text-center text-[12px] hover:bg-gray-400">
            Previous
        </button>

        <button 
            type="button" 
            className="block mt-[10px] w-[100px] h-[25px] cursor-pointer border-0 bg-white text-center text-[12px] hover:bg-gray-400">
            + Add ingredient
        </button>

        <button 
            type="button" 
            className="block mt-[10px] w-[45px] h-[25px] cursor-pointer border-0 bg-white text-center text-[12px] hover:bg-gray-400">
            Next
        </button>

        <button 
            type="button" 
            className="ml-auto mt-[10px] w-[100px] h-[25px] bg-white cursor-pointer hover:bg-gray-400">
            Save recipe
        </button>

        </div> 

        </div>
        </div>
    )
}
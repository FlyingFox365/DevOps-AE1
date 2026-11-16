"use client"
import React from "react";
import Link from "next/link";

export default function SignUp() {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [error, setError] = React.useState(false);
    const [username, setUsername] = React.useState("");
    const[invalidUsername, setInvalidUsername]=React.useState(false)
    const[invalidPassword, setInvalidPassword]=React.useState(false)

    return (
        <div className="flex flex-1 flex-col items-center justify-center bg-[#D9D9D9] dark:bg-[#121212] py-10">

                <div className="w-[550px] rounded-xl bg-[#CCCCFF] dark:bg-[#37305C] p-[50px] text-center">
                    
                    <div className="mb-12 text-[37px] text-white">
                        Welcome to DishIT
                    </div>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    setError(false);
                    if (email.trim() === "" || password.trim() === "" 
                    || username.trim() === "") {
                        setError(true);
                    }
                    setInvalidUsername(username.trim() !== "" && (username.length < 8 
                        || !/^[a-zA-Z][a-zA-Z0-9]+$/.test(username)) );

                    setInvalidPassword(password.trim() !== "" && (password.length < 8 
                        || !/(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).*/.test(password)) );

                }}>

                    <div className="mb-5 text-left">
                        <label className="mb-[6px] block text-[20px]">
                            Email Address
                        </label>

                        <p className="mb-3 text-white">Please provide an email address for your account</p> 

                        <input
                            type="email"
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-md border border-[#ccc] bg-[#F2F2F2] p-[8px] text-black dark:text-white dark:bg-[#7E7AE6]"
                        />
                        {!email.trim() && error && <p className="text-white">Please enter your email address</p>} 
                    </div>

                    <div className="mb-5 text-left">
                        <label className="mb-[6px] block text-[20px]">
                            Username
                        </label>

                        <p className="mb-3 text-white">Please provide a username for your account</p> 

                        <input
                            type="text"
                            className="w-full rounded-md border border-[#ccc] bg-[#F2F2F2] p-[8px] text-black dark:text-white dark:bg-[#7E7AE6]"
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        {!username.trim() && error && <p className="text-white">Please enter a username</p>}
                        {invalidUsername && <p className="text-white">Must contain minimum of 8 characters, using only letters or numbers and starting with a letter</p>}
                    </div>

                    <div className="mb-5 text-left">
                        <label className="mb-[6px] block text-[20px]">
                            Password
                        </label>

                        <p className="mb-3 text-white">Please provide a password for your account</p> 

                        <input
                            type="password"
                            className="w-full rounded-md border border-[#ccc] bg-[#F2F2F2] p-[8px] text-black dark:text-white dark:bg-[#7E7AE6]"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        {!password.trim() && error && <p className="text-sm text-[#FF0000]">Please enter a password</p>}
                        {invalidPassword && <p className="text-sm text-[#FF0000]">Must contain minimum of 8 characters, using minimum one lower and upper case letter and one special character</p>}

                    </div>

                    <button
                        type="submit"
                        className="mt-[10px] w-full cursor-pointer rounded-md border-0 bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B]"
                    >
                        Sign Up
                    </button>

                    <div className="mt-5 text-[14px]">
                        <Link
                            href="/guest-only-pages/signIn-page"
                            className="mt-[6px] block text-[#7E7AE6] no-underline hover:text-[#6B68D8] dark:text-[#D911CB] dark:hover:text-[#A60D9B]"
                        >
                            Already have an account?
                        </Link>
                    </div>
                </form>                
                </div>
                </div>
    );
}
"use client"
import React from "react";
import Link from "next/link";

export default function Reset() {
    const [email, setEmail] = React.useState("");
    const [error, setError] = React.useState(false);
    const [username, setUsername] = React.useState("");

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#D9D9D9] dark:bg-[#121212] py-10">

                <div className="w-full max-w-[550px] rounded-xl bg-[#CCCCFF] dark:bg-[#37305C] p-2 md:p-[50px] text-center">
                    
                    <div className="mb-12 text-[37px] text-black dark:text-white">
                        Forgot Password
                    </div>

                    <p className="mb-5 text-black dark:text-white"> Enter your email or username, and we'll send you a password reset link.</p>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    setError(false);
                    if (email.trim() === "" && username.trim() === "") {
                        setError(true);
                    }
                }}>

                    <div className="mb-5 text-left">
                        <label className="mb-[6px] block text-[30px] text-black dark:text-white">
                            Email Address
                        </label>

                    <p className="mb-3 text-sm text-black dark:text-white"> Please provide the email address linked to your account.</p> 
                    
                    <input type="email" 
                    value={email} 
                    className="w-full rounded-md border border-[#ccc] bg-[#F2F2F2] p-[8px] text-black dark:text-white dark:bg-[#7E7AE6]" 
                    onChange={(e) => setEmail(e.target.value)} 
                    />

                    <p className="mt-[20px] mb-[10px] text-center text-black dark:text-white hidden md:block">─────────────── Or ───────────────</p>

                    <p className="mt-[20px] mb-[10px] text-center text-black dark:text-white md:hidden">──────── Or ────────</p>

                    <label className="mb-[6px] block text-[30px] text-black dark:text-white">
                        Username
                    </label>

                    <p className="mb-3 text-sm text-black dark:text-white"> Please provide the username linked to your account </p> 
                    
                    <input 
                        type="text"
                        className="w-full rounded-md border border-[#ccc] bg-[#F2F2F2] p-[8px] text-black dark:text-white dark:bg-[#7E7AE6]" 
                        onChange={(e) => setUsername(e.target.value)} 
                    /> 
                    {error && <p className="text-sm text-[#FF0000]">Please provide your email address or username</p>}

                    <button
                        type="submit"
                        className="mt-[25px] w-full cursor-pointer rounded-md border-0 bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B]"
                    >
                        Reset
                    </button>

                    <div className="mt-5 text-[14px]">
                        <Link
                            href="/guest-only-pages/signIn-page"
                            className="mt-[6px] block text-[#7E7AE6] no-underline hover:text-[#5B56B8] dark:text-[#D911CB] dark:hover:text-[#A60D9B]"
                        >
                            Back to sign in page
                        </Link>
                    </div>
                    </div>
                </form>                
                </div>
                </div>
    );
}
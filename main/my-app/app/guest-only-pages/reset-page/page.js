"use client"
import React from "react";
import Link from "next/link";

export default function Reset() {
    const [email, setEmail] = React.useState("");
    const [error, setError] = React.useState(false);
    const [username, setUsername] = React.useState("");

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#CCCCFF] py-10">

                <div className="w-[550px] rounded-xl bg-white p-[50px] text-center">
                    
                    <div className="mb-12 text-[37px] text-black">
                        Forgot Password
                    </div>

                    <p className="mb-5 text-[#666]"> Enter your email or username, and we'll send you a password reset link.</p>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    setError(false);
                    if (email.trim() === "" && username.trim() === "") {
                        setError(true);
                    }
                }}>

                    <div className="mb-5 text-left">
                        <label className="mb-[6px] block text-[20px]">
                            Email Address
                        </label>

                    <p className="mb-3 text-sm text-[#666]"> Please provide the email address linked to your account.</p> 
                    
                    <input type="email" 
                    value={email} 
                    className="w-full rounded-md border border-[#ccc] bg-[#F2F2F2] p-[8px]" 
                    onChange={(e) => setEmail(e.target.value)} 
                    />

                    <p className="mt-[20px] mb-[10px] text-center">─────────────── Or ───────────────</p>

                    <label className="mb-[6px] block text-[20px]">
                        Username
                    </label>

                    <p className="mb-3 text-sm text-[#666]"> Please provide the username linked to your account </p> 
                    
                    <input 
                        type="text"
                        className="w-full rounded-md border border-[#ccc] bg-[#F2F2F2] p-[8px]" 
                        onChange={(e) => setUsername(e.target.value)} 
                    /> 
                    {error && <p className="text-sm text-[#FF0000]">Please provide your email address or username</p>}

                    <button
                        type="submit"
                        className="mt-[25px] w-full cursor-pointer rounded-md border-0 bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8]"
                    >
                        Reset
                    </button>

                    <div className="mt-5 text-[14px]">
                        <Link
                            href="/guest-only-pages/signIn-page"
                            className="mt-[6px] block text-black no-underline hover:text-[#7E7AE6]"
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
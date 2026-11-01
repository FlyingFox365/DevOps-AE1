"use client"
import React from "react";
import Link from "next/link";

export default function SignUp() {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [error, setError] = React.useState(false);
    const [username, setUsername] = React.useState("");

    return (
        <div className="flex h-screen flex-col items-center justify-center bg-[#CCCCFF]">

                <div className="w-[550px] rounded-xl bg-white px-[50px] py-[15px] text-center">
                    
                    <div className="mb-4 text-[37px] text-black">
                        Welcome to DishIT
                    </div>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    setError(false);
                    if (email.trim() === "" || password.trim() === "" 
                    || username.trim() === "") {
                        setError(true);
                    }
                }}>

                    <div className="mb-5 text-left">
                        <label className="mb-[6px] block text-[20px]">
                            Email Address
                        </label>

                        <input
                            type="email"
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-md border border-[#ccc] bg-[#F2F2F2] p-[8px]"
                        />
                        {!email.trim() && error && <p className="text-sm text-[#FF0000]">Please enter your email address</p>} 
                    </div>

                    <div className="mb-5 text-left">
                        <label className="mb-[6px] block text-[20px]">
                            Username
                        </label>

                        <input
                            type="text"
                            className="w-full rounded-md border border-[#ccc] bg-[#F2F2F2] p-[8px]"
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        {!username.trim() && error && <p className="text-sm text-[#FF0000]">Please enter a username</p>}
                    </div>

                    <div className="mb-5 text-left">
                        <label className="mb-[6px] block text-[20px]">
                            Password
                        </label>

                        <input
                            type="password"
                            className="w-full rounded-md border border-[#ccc] bg-[#F2F2F2] p-[8px]"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        {!password.trim() && error && <p className="text-sm text-[#FF0000]">Please enter your password</p>}
                    </div>

                    <button
                        type="submit"
                        className="mt-[10px] w-full cursor-pointer rounded-md border-0 bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8]"
                    >
                        Sign Up
                    </button>

                    <div className="mt-5 text-[14px]">
                        <Link
                            href="/guest-only-pages/signIn-page"
                            className="mt-[6px] block text-black no-underline hover:text-[#7E7AE6]"
                        >
                            Already have an account?
                        </Link>
                    </div>
                </form>                
                </div>
                </div>
    );
}
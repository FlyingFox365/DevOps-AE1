"use client"
import React from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function SignIn() {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [error, setError] = React.useState(false);

    async function attemptLogin(email, password) {
        await signIn("credentials", {
            email: email,
            password: password,
            redirectTo: "/edit-profile",
        });
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white dark:bg-[#121212] py-10">

                <div className="w-[550px] rounded-xl bg-[#CCCCFF] p-[50px] text-center">
                    
                    <div className="mb-12 text-[37px] text-black">
                        Welcome back to DishIT
                    </div>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    setError(false);
                    if (email.trim() === "" || password.trim() === "") {
                        setError(true);
                    }
                    else {
                        attemptLogin(email, password);
                    }
                }}>

                    <div className="mb-5 text-left">
                        <label className="mb-[6px] block text-[20px]">
                            Your email
                        </label>

                    <p className="mb-3 text-sm text-[#666]">Please enter your email address</p> 

                        <input
                            type="email"
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-md border border-[#ccc] bg-[#F2F2F2] p-[8px]"
                        />
                        {!email.trim() && error && <p className="text-sm text-[#FF0000]">Please enter your email address</p>} 
                    </div>

                    <div className="mb-5 text-left">
                        <label className="mb-[6px] block text-[20px]">
                            Your password
                        </label>

                        <p className="mb-3 text-sm text-[#666]">Please enter your password</p> 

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
                        Sign In
                    </button>

                    <div className="mt-5 flex justify-between text-[14px]">
                        <Link
                            href="/guest-only-pages/signUp-page"
                            className="mt-[6px] block text-black no-underline hover:text-[#7E7AE6]"
                        >
                            Don't have an account?
                        </Link>

                        <Link
                            href="/guest-only-pages/reset-page"
                            className="mt-[6px] block text-black no-underline hover:text-[#7E7AE6]"
                        >
                            Forgot password
                        </Link>
                    </div>
                </form>                
                </div>
                </div>
    );
}
"use client"
import React from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { signOut, useSession } from "next-auth/react";
import { useTheme } from "@/app/components/theme-provider";

export default function SignIn() {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [error, setError] = React.useState(false);
    const { theme, toggleTheme } = useTheme();
    const { data: session, status } = useSession();

    async function attemptLogin(email, password) {
        const result = await signIn("credentials", {
            email: email,
            password: password,
            redirect: false,
        });

        if (result?.error) {
            setError(true);
            return;
        }

        window.location.href = "/signed-in-only-pages/edit-profile";
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#D9D9D9] dark:bg-[#121212] py-10">

                <div className="w-full max-w-[550px] rounded-xl bg-[#CCCCFF] dark:bg-[#37305C] p-2 md:p-[50px] text-center">
                    
                    <div className="mb-12 text-[37px] text-black dark:text-white">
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
                        <label className="mb-[6px] block text-[30px] text-black dark:text-white">
                            Your email
                        </label>

                    <p className="mb-3 text-black dark:text-white">Please enter your email address</p> 

                        <input
                            type="email"
                            onChange={(e) => { setEmail(e.target.value);
                            setError(false);
                            }}
                            className="w-full rounded-md border border-[#ccc] bg-[#F2F2F2] p-[8px] text-black dark:text-white dark:bg-[#7E7AE6]"
                        />
                        {!email.trim() && error && <p className="text-[#FF0000]">Email address is required</p>} 
                    </div>

                    <div className="mb-5 text-left">
                        <label className="mb-[6px] block text-[30px] text-black dark:text-white">
                            Your password
                        </label>

                        <p className="mb-3 text-black dark:text-white">Please enter your password</p> 

                        <input
                            type="password"
                            className="w-full rounded-md border border-[#ccc] bg-[#F2F2F2] dark:bg-[#7E7AE6] p-[8px] text-black dark:text-white"
                            onChange={(e) => { setPassword(e.target.value);
                            setError(false);
                            }}
                        />
                        {!password.trim() && error && <p className=" text-[#FF0000]">Password is required</p>}

                        {error && email.trim() && password.trim() && (<p className="text-[#FF0000]">Invalid email or password. Please check your details and try again.</p>)}
                    
                    </div>

                    <button
                        type="submit"
                        className="mt-[10px] w-full cursor-pointer rounded-md border-0 bg-[#7E7AE6] p-3 text-white hover:bg-[#6B68D8] dark:bg-[#D911CB] dark:hover:bg-[#A60D9B] dark:border-[#7E7AE6]"
                    >
                        Sign In
                    </button>

                    <div className="mt-5 flex justify-between text-[14px]">
                        <Link
                            href="/guest-only-pages/signUp-page"
                            className="mt-[6px] block text-[#7E7AE6] no-underline hover:text-[#5B56B8] dark:text-[#D911CB] dark:hover:text-[#A60D9B]"
                        >
                            Don't have an account?
                        </Link>

                        <Link
                            href="/guest-only-pages/reset-page"
                            className="mt-[6px] block text-[#7E7AE6] no-underline hover:text-[#5B56B8] dark:text-[#D911CB] dark:hover:text-[#A60D9B]"
                        >
                            Forgot password
                        </Link>
                    </div>
                </form>                
                </div>
                </div>
    );
}
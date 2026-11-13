'use client'
import Image from "next/image";
import { useState } from 'react';
import { signIn } from "next-auth/react";

export default function LandingPage() {
  const [usernames, setUsernames] = useState([]);
  const [error, setError] = useState('');

  async function getUsernames() {
    try {
      const response = await fetch('/api/users');
      const body = await response.text();
      const data = body ? JSON.parse(body) : {};
      if (!response.ok) {
        throw new Error(data.error || 'Could not load usernames');
      }
      setError('');
      setUsernames(data.usernames || []);
    } catch (err) {
      setError(err.message || 'No UserNames Retrieved');
    }
  }

  async function handleAutoLogin() {
        await signIn("credentials", {
            email: "test@dishit.com",
            password: "password123",
            redirectTo: "/edit-profile",
        });
    }

  return (
    <div className="flex flex-col flex-1 w-full items-center justify-center bg-zinc-50 dark:bg-black">
        <div className="flex items-center gap-4 w-full justify-center">
          <Image
          src="/placeholder-items/pizza.png"
          alt="DishIT Logo"
          width={100}
          height={100}
          priority
          />
          <p>Browse Recipes</p>
        </div>

        <div className="flex items-center gap-4 w-full justify-center">
          <p>Log In</p>
          <Image
          src="/placeholder-items/login.png"
          alt="DishIT Logo"
          width={100}
          height={100}
          priority
          />
        </div>

        <div className="flex items-center gap-4 w-full justify-center">
          <Image
          src="/placeholder-items/pasta.png"
          alt="DishIT Logo"
          width={100}
          height={100}
          priority
          />
          <p>Random Recipe</p>
        </div>


        FOR TESTING SESSIONS PRESS THIS TO PRINT ALL USERNAMES IN THE DATABASE
        <button onClick={getUsernames}>
          Print Usernames
        </button>
        <p>{usernames.length > 0 ? `Usernames (${usernames.length}): ${usernames.join(', ')}` : 'No usernames to display'}</p>

        <button onClick={handleAutoLogin}>
            Test Login by logging in with a default user
        </button>
    </div>
  );
}

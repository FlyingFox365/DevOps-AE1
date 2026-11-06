import Image from "next/image";

export default function LandingPage() {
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
    </div>
  );
}

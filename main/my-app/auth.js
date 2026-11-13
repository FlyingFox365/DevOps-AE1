import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
console.log("Secret loaded:", !!process.env.AUTH_SECRET);
export const { handlers, signIn, signOut, auth } = NextAuth({
      
providers: [
      Credentials({
            credentials: {
            email: {},
            password: {},
            },

            async authorize(credentials) {
            if (
                  credentials.email === "test@dishit.com" &&
                  credentials.password === "password123"
            ) {
                  return {
                        id: "1",
                        name: "Test User",
                        email: "test@dishit.com",
                  };
            }

            return null;
            },
      }),
],
});
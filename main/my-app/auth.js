import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

console.log("Secret loaded:", !!process.env.AUTH_SECRET);

async function getLoginDetails() {
try {
      const response = await fetch('http://localhost:3000/api/email');
      const data = await response.json();
      if (!response.ok) {
            throw new Error(data.error || 'Could not load emails');
      }
      return data.emails || [];
} catch (err) {
      console.error(err);
      return [];
}
}

async function getPassword(email) {
try {
      const response = await fetch(
            `http://localhost:3000/api/password?email=${encodeURIComponent(email)}`
      );
      const data = await response.json();
      if (!response.ok) {
            throw new Error(data.error || 'Could not load password');
      }
      return data.password || null;
} catch (err) {
      console.error(err);
      return null;
}
}

export const { handlers, signIn, signOut, auth } = NextAuth({

providers: [
      Credentials({
            credentials: {
            email: {},
            password: {},
            },
            async authorize(credentials) {
            const emails = await getLoginDetails();
            const storedPassword = await getPassword(credentials.email);
            if (
                  emails.includes(credentials.email) &&
                  credentials.password === storedPassword
            ) {
                  return {
                        id: credentials.email,
                        email: credentials.email,
                        password: storedPassword,
                  };
            }
            return null;
            },
      }),
],
});
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { redirect } from "next/dist/server/api-utils";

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

async function getUsernameThemeRole(email) {
try {
      const response = await fetch(
            `http://localhost:3000/api/usernameThemeRole?email=${encodeURIComponent(email)}`
      );
      const data = await response.json();
      if (!response.ok) {
            throw new Error(data.error || 'Could not load user information');
      }
      return data;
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
                  const userInfo = await getUsernameThemeRole(credentials.email);
                  if (
                        emails.includes(credentials.email) &&
                        credentials.password === storedPassword
                  ) {
                        return {
                              id: credentials.email[0] + credentials.email[1] + Math.random().toString(36).substring(2, 15),
                              email: credentials.email,
                              password: storedPassword,
                              username: userInfo.username,
                              theme: userInfo.theme,
                              role: userInfo.role,
                        };
                  }
                  return null;
                  },
            }),
      ],

      callbacks: {
            async jwt({ token, user }) {
                  if (user) {
                  token.username = user.username;
                  token.theme = user.theme;
                  token.role = user.role;
                  }

                  return token;
            },

            async session({ session, token }) {
                  session.user.username = token.username;
                  session.user.theme = token.theme;
                  session.user.role = token.role;

                  return session;
            },
      },

      pages: {
            signIn: "/guest-only-pages/signIn-page",
},
})
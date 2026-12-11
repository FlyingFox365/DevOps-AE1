import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { pool } from "./lib/db.js";

async function getUserByEmail(email) {
  try {
    const [rows] = await pool.query(
      "SELECT email, password_hash, username, theme, role FROM users WHERE email = ? LIMIT 1",
      [email]
    );
    return rows[0] || null;
  } catch (err) {
    console.error("Login lookup failed", err);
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
        if (!credentials?.email || !credentials?.password) return null;
        const user = await getUserByEmail(credentials.email);
        if (!user || credentials.password !== user.password_hash) return null;
        return {
          id: user.email,
          email: user.email,
          username: user.username,
          theme: user.theme,
          role: user.role,
        };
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
});
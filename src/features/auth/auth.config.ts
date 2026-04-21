import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const authConfig: NextAuthConfig = {
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize(credentials) {
        const email = credentials?.email;
        const password = credentials?.password;

        const validEmail = process.env.AUTH_USER_EMAIL;
        const validPassword = process.env.AUTH_USER_PASSWORD;

        if (!email || !password || !validEmail || !validPassword) {
          return null;
        }

        if (email === validEmail && password === validPassword) {
          return {
            id: "1",
            name: "Demo User",
            email,
          };
        }

        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = typeof token.id === "string" ? token.id : "1";
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};

import { db } from "@/lib/db";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { User } from "@prisma/client";
import { signJwt } from "@/lib/jwt";
// import { compileActivationTemplate, sendMail } from "../mail";
import { sendEmail } from "../utils";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth, { NextAuthConfig } from "next-auth";
export const config = {
  adapter: PrismaAdapter(db),
  // @ts-ignore
  allowDangerousEmailAccountLinking: true,
  pages: {
    signIn: "/sign-in",
  },
  session: {
    // ! session in nextauth will be stored in the cookie (http only)
    strategy: "jwt",
  },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID_PROD!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET_PROD!,
      authorization: {
        params: {
          scope: "openid profile email",
        },
      },

      async profile(profile) {
        return {
          id: profile.sub,
          username: `${profile.given_name} ${profile.family_name ? profile.family_name : ""
            }`,
          email: profile.email,
          image: profile.picture,
          emailVerified: new Date(),
        };
      },
    }),
    Credentials({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "text",
          placeholder: "Your Email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      // ! credentials callback run whenever we sign in with credentials provider
      async authorize(credentials) {
        if (!credentials) throw new Error("No credentials provided");

        const email = typeof credentials?.email === "string" ? credentials.email : undefined;
        if (!email) throw new Error("No email provided");
        const user = await db.user.findUnique({
          where: {
            email,
          },
        });
        if (!user) throw new Error("No user found");
        if (typeof credentials?.password !== "string" || !credentials.password) throw new Error("No password provided");

        const isPasswordValid = await bcrypt.compare(
          credentials.password!,
          user.password!
        );
        if (!isPasswordValid) throw new Error("Invalid password");

        if (!user.emailVerified) {
          // TODO: Implement email activation for NextAuth v5
          // const jwtUserId = signJwt({
          //   userId: user.id,
          // });
          // const activationUrl = `${process.env.NEXTAUTH_URL_PROD}/activation/${jwtUserId}`;
          // const body = await compileActivationTemplate(user.username!, activationUrl);
          // await sendMail({ to: user.email!, subject: "Activate your account", body });
          throw new Error("Please check your email to activate your account");
        }

        const { password, ...rest } = user;

        return rest;
      },
    }),
  ],
  callbacks: {
    // ! jwt and session callback run whenever a user signs in or when we check session hook (useSession, or getSession, or getServerSession)

    // ! user got from all providers, user object is available when the user sign in for the first time after that whenever we use session hook  the user will be undefined, so the user object is only available when the user sign in for the first time, so we have to put the user object into the token and then we can send the token to session callback

    // ! conclusion: user object is only available when the user sign in for the first time, after that we have to put the user object into the token, and then we can send the token to session callback, session callback will run whenever we use session hook
    signIn: async ({ user, account }: { user: any; account: any }) => {
      if (account?.provider !== "credentials") return true;

      if (!user) throw new Error("No user found");

      const existingUser = await db.user.findUnique({
        where: {
          id: user.id,
        },
      });
      if (!existingUser) throw new Error("No user found");
      if (!existingUser.emailVerified) return false;

      return true;
    },
    jwt: async ({ token, user, trigger, session }: { token: any; user: any; trigger: any; session: any }) => {
      if (user) token.user = user as unknown as User;
      if (trigger === "update" && session?.user) {
        // Only spread session.user if it exists and trigger is "update"
        return { ...token, user: { ...token.user, ...session.user } };
      }
      return token;
    },
    session: async ({ token, session }: { token: any; session: any }) => {
      if (token.user) session.user = token.user;
      // ! session callback run whenever we check session hook (useSession, or getSession, or getServerSession)
      return session;
    },
  },
} as NextAuthConfig;

export const { handlers, auth, signIn, signOut } = NextAuth(config);

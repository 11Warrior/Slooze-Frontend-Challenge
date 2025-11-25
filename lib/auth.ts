// "use server"

import { NextAuthOptions, User } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "./prisma";
import bcrypt from "bcrypt";

export const authOptions: NextAuthOptions = {
    session: { strategy: "jwt" },
    providers: [
        Credentials({  
            credentials: { email: {}, password: {}},
            async authorize(credentials) {
                if (credentials?.email || credentials?.password) return null;
                const user = await prisma.user.findUnique({where: {email: credentials?.email, password: credentials?.password}});
                if (!user) return null;
                const ok = await bcrypt.compare((credentials?.password as string), (user.password as string));
                if (!ok) return null;
                return {id : user.id, name: user.name, email: user.email, role: user.role}
            }
        })
    ],

    callbacks: {
        async jwt({token , user}) {
            if (user) {
                token.id = user.id;
                token.email = user.email
            }
            return token;
        },

        async session({session, token}) {
            if (token) {
                (session as any).user.id = token.id;
                (session as any).user.role = token.role;
            }
            return session;
        }
    },

    pages: {signIn: '/login'},
    secret: process.env.NEXT_AUTH_SECRET

}
import NextAuth from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
interface User {

user: {
    email: string;
    name: string;
    role: string;



},
    token: string;
}



  interface Session {
    user: User['user']
  }
}



declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
  interface JWT  extends User{
    /** OpenID ID Token */
    
  }
}


//change

import NextAuth, { DefaultSession, DefaultUser } from "next-auth"

declare module "next-auth" {
  interface Session extends DefaultSession {
    token?: string
    user: {
      id?: string
      name?: string | null
      email?: string | null
    } & DefaultSession["user"]
  }

  interface User extends DefaultUser {
    token?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    token?: string
    user?: {
      id?: string
      name?: string | null
      email?: string | null
    }
  }
}

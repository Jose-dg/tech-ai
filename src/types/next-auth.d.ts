import NextAuth from "next-auth";
import { JWT as DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    accessToken: string;
    user: {
      id: string | number;
      name: string;
      email: string;
      avatar: string;
      isStaff: boolean;
      isSuperuser: boolean;
      isActive: boolean;
    };
  }

  interface User {
    id: number;
    name: string;
    email: string;
    avatar: string;
    accessToken: string;
    isStaff: boolean;
    isSuperuser: boolean;
    isActive: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id: string | number;
    name: string;
    email: string;
    avatar: string;
    accessToken: string;
    isStaff: boolean;
    isSuperuser: boolean;
    isActive: boolean;
  }
}

// types/next-auth.d.ts
import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    user: {
      id: number;
      email: string;
      name: string;
      avatar: string | null;
      isStaff: boolean;
      isSuperuser: boolean;
      isActive: boolean;
    };
  }

  interface User {
    id: number;
    email: string;
    name: string;
    avatar: string | null;
    isStaff: boolean;
    isSuperuser: boolean;
    isActive: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    id: number;
    email: string;
    name: string;
    avatar: string | null;
    isStaff: boolean;
    isSuperuser: boolean;
    isActive: boolean;
  }
}

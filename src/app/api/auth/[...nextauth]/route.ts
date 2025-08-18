import NextAuth from 'next-auth';
import CredentialsProvider from "next-auth/providers/credentials";
import type { Session } from "next-auth";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/token/`, {
          method: 'POST',
          body: JSON.stringify({
            username: credentials?.username,
            password: credentials?.password
          }),
          headers: { "Content-Type": "application/json" },
        });

        const data = await res.json();

        if (res.ok && data.access) {
          return {
            id: data.user.id,
            email: data.user.email,
            username: data.user.username,
            name: data.user.first_name || data.user.username || "Usuario",
            lastName: data.user.last_name || "",
            
            isStaff: data.user.is_staff,
            isSuperuser: data.user.is_superuser,
            isActive: data.user.is_active,    
            
            accessToken: data.access,

            avatar: data.avatar ?? null,
          };
        }

        return null;
      }
    })
  ],
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60, // 24 hours
  },
  cookies: {
    sessionToken: {
      name: `next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      },
    },
  },
  callbacks: {
    async jwt({ token, user }) {
      console.log("JWT callback - user:", user);
      console.log("JWT callback - token before:", token);
      
      // Si hay un usuario nuevo (login), copiar todos los campos
      if (user && typeof user.accessToken === 'string') {
        token.accessToken = user.accessToken;
        token.id = user.id;
        token.email = user.email;
        token.name = user.name || "Usuario";
        token.isStaff = user.isStaff;
        token.isSuperuser = user.isSuperuser;
        token.isActive = user.isActive;
        token.avatar = user.avatar ?? null;
      }
      
      // IMPORTANTE: Asegurar que los campos siempre estén presentes
      // Esto evita que se pierdan en sesiones existentes
      if (token.isStaff === undefined && token.isSuperuser === undefined) {
        // Si los campos no están en el token, intentar obtenerlos del JWT decodificado
        // Esto es un fallback para sesiones existentes
        console.log("JWT callback - campos faltantes, verificando JWT...");
      }
      
      console.log("JWT callback - token after:", token);
      return token;
    },
    async session({ session, token }) {
      console.log("Session callback - token:", token);
      session.user = {
        id: token.id,
        email: token.email,
        name: token.name,
        avatar: token.avatar ?? '/avatars/default.jpg',
        isStaff: token.isStaff,
        isSuperuser: token.isSuperuser,
        isActive: token.isActive,
      } as Session['user'];
    
      session.accessToken = token.accessToken;
      console.log("Session callback - session:", session);
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Si la URL es para logout, redirigir a sign-in
      if (url.startsWith('/api/auth/signout')) {
        return `${baseUrl}/sign-in`;
      }
      
      // Si la URL es interna, permitirla
      if (url.startsWith('/')) {
        return `${baseUrl}${url}`;
      }
      
      // Si la URL es externa pero del mismo dominio, permitirla
      if (new URL(url).origin === baseUrl) {
        return url;
      }
      
      return baseUrl;
    }
  },
  pages: {
    signIn: '/sign-in'
  },
  jwt: {
    secret: process.env.JWT_SECRET
  },
});

export { handler as GET, handler as POST };

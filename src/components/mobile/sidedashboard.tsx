'use client';

import React from 'react';
import { useSession } from 'next-auth/react';

import DashboardUser from './dashboarduser';
import SecondSidebar from './secondsidebar';
import SecondSidebar2 from './secondsidebar2';
import SecondSidebar3 from './secondsidebar3';

type CustomSessionUser = {
   id: number;
   name: string;
   email: string;
   avatar: string;
   isStaff: boolean;
   isSuperuser: boolean;
   isActive: boolean;
};

export default function SideDashboard() {
   const { data: session, status } = useSession();

   console.log('SideDashboard session:', session);
   console.log('SideDashboard user:', session?.user);

   if (status === 'loading') {
      return <div>Cargando panel...</div>;
   }

   if (!session?.user) {
      return <div>No autenticado</div>;
   }

   // ✅ Aquí le decimos a TypeScript que nuestro usuario tiene más propiedades
   const user = session.user as CustomSessionUser;

   console.log('SideDashboard user.isStaff:', user.isStaff);
   console.log('SideDashboard user.isSuperuser:', user.isSuperuser);
   console.log('SideDashboard user.isActive:', user.isActive);

   const isAdmin = user.isStaff || user.isSuperuser;

   return isAdmin ? <SecondSidebar2 /> : <DashboardUser />;
}

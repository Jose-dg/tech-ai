'use client'

import React from 'react';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { useDateStore } from '../../state';

export default function TabsPicker() {
  const { setActiveDateRange } = useDateStore();

  const handleTabChange = (value: string) => {
    setActiveDateRange(value);
  };

  return (
    <Tabs defaultValue="90d" onValueChange={handleTabChange}>
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="all">Todo</TabsTrigger>
        <TabsTrigger value="this-year">Este año</TabsTrigger>
        <TabsTrigger value="current-month">Mes actual</TabsTrigger>
        <TabsTrigger value="last-month">Mes anterior</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
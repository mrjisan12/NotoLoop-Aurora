import React from 'react';
import { Metadata } from 'next';
import { PurchasedResourcesGrid } from './_components/PurchasedResourcesGrid';

export const metadata: Metadata = {
  title: 'My Purchased Resources | NotoLoop',
  description: 'Access and download all your unlocked notes and study guides.',
};

export default function MyPurchasesPage() {
  return <PurchasedResourcesGrid />;
}


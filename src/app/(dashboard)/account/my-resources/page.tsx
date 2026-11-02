import React from 'react';
import { Metadata } from 'next';
import { MyResourcesTable } from './_components/MyResourcesTable';

export const metadata: Metadata = {
  title: 'My Uploaded Notes | NotoLoop',
  description: 'Manage and sell your uploaded study guides and course notes.',
};

export default function MyResourcesPage() {
  return <MyResourcesTable />;
}


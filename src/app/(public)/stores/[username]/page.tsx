import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { StoreProfileClient } from './_components/StoreProfileClient';

interface StorePageProps {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({
  params,
}: StorePageProps): Promise<Metadata> {
  const { username } = await params;
  const decoded = decodeURIComponent(username);
  return {
    title: `@${decoded} | Notoloop Creator Store`,
    description: `Browse verified student study notes and resources from @${decoded} on Notoloop.`,
  };
}

async function StoreContent({ params }: StorePageProps) {
  const { username } = await params;
  return <StoreProfileClient username={username} />;
}

export default function StoreProfilePage(props: StorePageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center py-20">
          <div className="w-10 h-10 border-4 border-[#0B1B3D] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <StoreContent {...props} />
    </Suspense>
  );
}

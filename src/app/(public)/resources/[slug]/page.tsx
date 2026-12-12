import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { ResourceDetailClient } from './_components/ResourceDetailClient';

interface ResourcePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ResourcePageProps): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  return {
    title: `${decoded} | NotoLoop`,
    description: 'Preview and download peer-verified student study notes on NotoLoop.',
  };
}

async function ResourceContent({ params }: ResourcePageProps) {
  const { slug } = await params;
  return <ResourceDetailClient slug={slug} />;
}

export default function ResourceDetailPage(props: ResourcePageProps) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-[#0B1B3D] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ResourceContent {...props} />
    </Suspense>
  );
}

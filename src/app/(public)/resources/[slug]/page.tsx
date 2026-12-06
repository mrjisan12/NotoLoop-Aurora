import React, { Suspense } from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { ALL_RESOURCES } from '@/constants/mockData';
import { PdfWatermarkedPreview } from './_components/PdfWatermarkedPreview';
import { NotePurchaseCard } from './_components/NotePurchaseCard';
import { NoteReviewsSection } from './_components/NoteReviewsSection';
import { ResourceCard } from '@/components/cards/ResourceCard';

interface ResourcePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_RESOURCES.map((r) => ({
    slug: r.slug,
  }));
}

export async function generateMetadata({
  params,
}: ResourcePageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = ALL_RESOURCES.find((r) => r.slug === slug) || ALL_RESOURCES[0];

  return {
    title: `${resource.title} (${resource.university}) | NotoLoop`,
    description: resource.description,
  };
}

async function ResourceContent({ params }: ResourcePageProps) {
  const { slug } = await params;
  const resource = ALL_RESOURCES.find((r) => r.slug === slug) || ALL_RESOURCES[0];

  if (!resource) {
    notFound();
  }

  // Related resources
  const relatedResources = ALL_RESOURCES.filter(
    (r) => r.id !== resource.id && (r.university === resource.university || r.subject === resource.subject)
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm mb-6 flex-wrap font-medium">
        <Link href="/" className="text-slate-600 hover:text-[#003366] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <Link href="/resources" className="text-slate-600 hover:text-[#003366] transition-colors">
          Resources
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <Link
          href={`/resources?university=${resource.university}`}
          className="text-[#003366] hover:text-[#009CD4] font-bold transition-colors"
        >
          {resource.university}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span
          className="text-[#003366] font-black truncate max-w-[180px] xs:max-w-[240px] sm:max-w-md"
          title={resource.title}
        >
          {resource.title}
        </span>
      </nav>

      {/* Main 2-Column Product Layout: Left Preview, Right Purchase Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Watermarked PDF Viewer (7 Cols) */}
        <div className="lg:col-span-7 min-w-0">
          <PdfWatermarkedPreview resource={resource} />
        </div>

        {/* Right Column: Note Purchase Card (5 Cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 min-w-0">
          <NotePurchaseCard resource={resource} />
        </div>
      </div>

      {/* Specific Note Reviews Section */}
      <NoteReviewsSection resource={resource} />

      {/* Related Resources Carousel/Grid */}
      {relatedResources.length > 0 && (
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-[#003366]">
              More from {resource.university} &amp; Similar Subjects
            </h3>
            <Link
              href="/resources"
              className="text-xs font-bold text-[#003366] hover:text-[#009CD4] flex items-center gap-1 transition-colors"
            >
              <span>Browse all</span>
              <span>→</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {relatedResources.map((item) => (
              <ResourceCard key={item.id} resource={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ResourceDetailPage(props: ResourcePageProps) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-[#003366] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ResourceContent {...props} />
    </Suspense>
  );
}

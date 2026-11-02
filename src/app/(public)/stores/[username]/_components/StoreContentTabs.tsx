'use client';

import React, { useState } from 'react';
import { ResourceItem, StudentStore } from '@/types';
import { ResourceCard } from '@/components/cards/ResourceCard';
import { Star, MessageSquare, BookOpen, Layers } from 'lucide-react';

interface StoreContentTabsProps {
  store: StudentStore;
  resources: ResourceItem[];
}

export const StoreContentTabs: React.FC<StoreContentTabsProps> = ({
  store,
  resources,
}) => {
  const [activeTab, setActiveTab] = useState<
    'Overview' | 'Notes' | 'Question Banks' | 'Guides' | 'Reviews'
  >('Overview');

  const tabs: Array<'Overview' | 'Notes' | 'Question Banks' | 'Guides' | 'Reviews'> = [
    'Overview',
    'Notes',
    'Question Banks',
    'Guides',
    'Reviews',
  ];

  const filteredResources = resources.filter((res) => {
    if (activeTab === 'Overview') return true;
    if (activeTab === 'Notes') return res.docType === 'Notes';
    if (activeTab === 'Question Banks') return res.docType === 'Question Bank' || res.docType === 'Past Paper';
    if (activeTab === 'Guides') return res.docType === 'Study Guide' || res.docType === 'Formula Sheet';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Tab Navigation Buttons */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'border-purple-600 text-purple-600 dark:text-purple-400 bg-purple-50/50 dark:bg-purple-950/20 rounded-t-xl'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Content Rendering */}
      {activeTab === 'Reviews' ? (
        <div className="space-y-4 max-w-3xl">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#13112c] border border-slate-200/90 dark:border-purple-900/30 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-black text-slate-900 dark:text-white">
                  {store.rating}
                </span>
                <div className="flex text-amber-400">
                  {'★'.repeat(5)}
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Based on {store.reviewCount} verified student ratings
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-700">
              99% Positive Feedback
            </span>
          </div>

          {/* Sample Reviews */}
          {[
            {
              author: 'Fahim Shakil (NSU ECE)',
              course: 'CSE110 Complete Notes',
              rating: 5,
              date: '2 days ago',
              comment:
                'Hands down the cleanest notes for CSE110. Her tracing tables on 2D arrays saved my final exam grade. 10/10 recommend!',
            },
            {
              author: 'Tahmid Hasan (BRAC CSE)',
              course: 'BRAC CSE215 Notes',
              rating: 5,
              date: '1 week ago',
              comment:
                'Clear OOP explanations with real Java syntax examples. Much better than the university slide decks alone.',
            },
            {
              author: 'Sabrina Rahman (IUB BBA)',
              course: 'Business Law Notes',
              rating: 5,
              date: '3 weeks ago',
              comment:
                'IRAC framework examples for Bangladesh Contract Act cases were pure gold. Got an A in my midterm!',
            },
          ].map((rev, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#13112c] border border-slate-200/80 dark:border-slate-800 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {rev.author}
                  </span>
                  <p className="text-xs text-purple-600 font-medium">
                    Verified purchase: {rev.course}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex text-amber-400 text-xs">
                    {'★'.repeat(rev.rating)}
                  </div>
                  <span className="text-[10px] text-slate-400">{rev.date}</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                &ldquo;{rev.comment}&rdquo;
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <span>Uploaded Notes &amp; Guides</span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {filteredResources.length} items
              </span>
            </h3>
          </div>

          {filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredResources.map((res) => (
                <ResourceCard key={res.id} resource={res} />
              ))}
            </div>
          ) : (
            <div className="p-10 text-center rounded-2xl bg-white dark:bg-[#13112c] border border-dashed border-slate-200 dark:border-slate-800 space-y-2">
              <Layers className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                No resources in &ldquo;{activeTab}&rdquo; category yet.
              </p>
              <button
                onClick={() => setActiveTab('Overview')}
                className="text-xs font-bold text-purple-600 hover:underline"
              >
                View all store resources
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};


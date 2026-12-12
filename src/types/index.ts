export type UniversityCode =
  | 'NSU'
  | 'BRAC'
  | 'IUB'
  | 'AIUB'
  | 'EWU'
  | 'ULAB'
  | 'DU'
  | 'UIU'
  | 'DIU'
  | 'BUET'
  | 'MIST'
  | 'SUST'
  | 'BUP'
  | 'AUST'
  | 'CU'
  | 'RU'
  | 'OTHER';

export type EducationLevel = 'O-Level' | 'A-Level' | 'University';

export type SubjectCategory =
  | 'CSE'
  | 'BBA'
  | 'Economics'
  | 'Architecture'
  | 'Law'
  | 'Engineering'
  | 'Biology'
  | 'Chemistry'
  | 'Physics'
  | 'Mathematics';

export type DocumentType =
  | 'Notes'
  | 'Question Bank'
  | 'Past Paper'
  | 'Study Guide'
  | 'Slides'
  | 'Formula Sheet'
  | 'Book'
  | 'Other';

export interface UniversityInfo {
  code: UniversityCode;
  name: string;
  fullName: string;
  logoUrl?: string;
  badgeBg: string;
  badgeText: string;
}

export interface StudentStore {
  id: string;
  username: string; // e.g. sarah_cse
  storeName: string; // e.g. "Sarah's Study Hub"
  ownerName: string;
  avatarUrl: string;
  bannerUrl: string;
  university: UniversityCode | string;
  department: string;
  yearLevel: string;
  bio: string;
  tagline?: string;
  rating: number;
  reviewCount: number;
  salesCount: number;
  resourcesCount: number;
  followersCount: number;
  isVerified?: boolean;
}

export interface ResourceItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  university: UniversityCode | string;
  courseCode: string; // e.g. CSE110
  courseName: string; // e.g. Programming Language I
  level: EducationLevel;
  subject: SubjectCategory | string;
  docType: DocumentType;
  price: number; // in BDT (৳)
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  salesCount: number;
  downloadsCount: number;
  pageCount: number;
  format: 'PDF' | 'DOCX' | 'ZIP';
  language: string;
  semester?: string;
  updatedAt: string;
  thumbnailUrl: string;
  previewPages: string[];
  whatsIncluded: string[];
  seller: {
    id: string;
    username: string;
    storeName: string;
    avatarUrl: string;
    university: string;
    rating: number;
    salesCount: number;
  };
  isTrending?: boolean;
  isFeatured?: boolean;
}

export interface TransactionItem {
  id: string;
  date: string;
  resourceId: string;
  resourceTitle: string;
  type: 'sold' | 'purchased';
  counterparty: string; // Buyer or Seller name
  counterpartyUsername: string;
  paymentMethod: 'bKash' | 'Nagad' | 'Card' | 'Rocket';
  amount: number;
  status: 'Completed' | 'Pending' | 'Failed';
}

export interface UserUploadedResource {
  id: string;
  slug: string;
  title: string;
  courseCode: string;
  university: string;
  price: number;
  salesCount: number;
  earnings: number;
  status: 'Published' | 'Draft' | 'Unlisted' | 'In Review' | 'Rejected';
  docType: DocumentType;
  uploadedAt: string;
  downloads: number;
  rating: number;
  thumbnailUrl: string;
}

export interface UserPurchasedResource {
  id: string;
  resourceSlug: string;
  title: string;
  courseCode: string;
  university: string;
  sellerStoreName: string;
  sellerUsername: string;
  purchaseDate: string;
  price: number;
  pageCount: number;
  downloadUrl?: string;
  thumbnailUrl: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: {
    name: string;
    avatarUrl: string;
    role: string;
    university: string;
  };
  publishedAt: string;
  readTime: string;
  category: 'Study Tips' | 'Exam Prep' | 'University Guide' | 'Seller Success';
  tags: string[];
}

export interface CommunityQuestion {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    username: string;
    avatarUrl: string;
    university: string;
    isVerified?: boolean;
  };
  category: 'Exam Prep' | 'Course Advice' | 'Study Groups' | 'Notes Request' | 'General';
  university: string;
  upvotes: number;
  answersCount: number;
  createdAt: string;
  tags: string[];
  solved?: boolean;
}

export * from '@/lib/mockUsers';



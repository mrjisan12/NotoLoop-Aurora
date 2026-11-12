import { StudyLevel } from '@/constants/institutions';

export interface StudentPurchase {
  id: string;
  title: string;
  seller: string;
  institution: string;
  price: number;
  date: string;
  file_type: string;
}

export interface SellerProduct {
  id: string;
  title: string;
  dept: string;
  price: number;
  original_price?: number;
  rating: number;
  reviews: number;
  thumbnailUrl?: string;
  salesCount?: number;
  status?: 'Published' | 'Draft' | 'Unlisted' | 'In Review';
}

export interface BankAccountInfo {
  account_name: string;
  account_number: string;
  bank_name: string;
  district_name: string;
  branch_name: string;
  phone_number: string;
}

export interface StoreInfo {
  name: string;
  rating: number;
  reviews_count: number;
  conversion_rate: string;
  verified: boolean;
  bio?: string;
  payout_method?: string;
  payout_wallet?: string;
  bank_account?: BankAccountInfo;
}

export interface UserMetrics {
  // Student metrics
  purchased_notes_count?: number;
  total_spent?: number;
  saved_items_count?: number;
  ai_tutor_sessions?: number;

  // Seller metrics
  total_selling_amount?: number;
  total_buying_amount?: number;
  total_notes_sold?: number;
  uploaded_notes_count?: number;
  growth_percentage?: string;
}

export interface MockUser {
  id: string;
  name: string;
  email: string;
  password: string;
  avatar: string;
  // Aliases for compatibility with existing components
  avatarUrl?: string;
  username?: string;
  storeName?: string;
  uploadedNotesCount?: number;
  purchasedNotesCount?: number;

  university: string;
  study_level?: StudyLevel;
  studyLevel?: StudyLevel;
  department: string;
  year: string;
  has_store: boolean;
  phone?: string;
  student_id_number?: string;
  is_verified?: boolean;
  store_info?: StoreInfo;
  bank_account?: BankAccountInfo;
  metrics: UserMetrics;
  recent_purchases?: StudentPurchase[];
  products?: SellerProduct[];
}

export const MOCK_USERS: MockUser[] = [
  {
    id: 'usr_student_01',
    name: 'Tanvir Hasan',
    email: 'student@gmail.com',
    password: 'password',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    username: 'tanvir_bracu',
    university: 'BRAC University',
    department: 'Computer Science & Engineering',
    year: '2nd Year',
    has_store: false,
    phone: '+880 1712-345678',
    student_id_number: '2023-1-60-112',
    is_verified: false,
    metrics: {
      purchased_notes_count: 8,
      total_spent: 950,
      saved_items_count: 14,
      ai_tutor_sessions: 32,
    },
    purchasedNotesCount: 8,
    recent_purchases: [
      {
        id: 'p1',
        title: 'CSE220 Data Structures Final Exam Revision Sheet',
        seller: "Sarah's Study Hub",
        institution: 'BRACU',
        price: 150,
        date: '2026-10-18',
        file_type: 'PDF (42 pages)',
      },
      {
        id: 'p2',
        title: 'MAT120 Differential Equations Formula & Solved Bank',
        seller: 'Ahmed Notes',
        institution: 'BRACU',
        price: 100,
        date: '2026-10-25',
        file_type: 'PDF (28 pages)',
      },
      {
        id: 'p3',
        title: 'ENG101 Critical Writing & Analytical Essays Summary',
        seller: 'BRAC Topper Guild',
        institution: 'BRACU',
        price: 80,
        date: '2026-09-12',
        file_type: 'PDF (18 pages)',
      },
      {
        id: 'p4',
        title: 'CSE111 Object Oriented Programming Master Cheatsheet',
        seller: "Sarah's Study Hub",
        institution: 'BRACU',
        price: 120,
        date: '2026-09-02',
        file_type: 'PDF (35 pages)',
      },
    ],
  },
  {
    id: 'usr_seller_02',
    name: 'Sarah Tasnim',
    email: 'seller@gmail.com',
    password: 'password',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    username: 'sarah_cse',
    storeName: "Sarah's Study Hub",
    university: 'North South University',
    department: 'Computer Science & Engineering',
    year: '3rd Year',
    has_store: true,
    phone: '+880 1794-882910',
    student_id_number: '2021-2-14-042',
    is_verified: true,
    store_info: {
      name: "Sarah's Study Hub",
      rating: 4.9,
      reviews_count: 93,
      conversion_rate: '12.9%',
      verified: true,
      bio: 'Top-rated Computer Science study guides, handwritten exam summaries, and solved past papers for NSU & BRAC students.',
      payout_method: 'bKash',
      payout_wallet: '01794882910',
    },
    metrics: {
      total_selling_amount: 18450,
      total_buying_amount: 1250,
      total_notes_sold: 234,
      uploaded_notes_count: 24,
      purchased_notes_count: 12,
      growth_percentage: '+28.4%',
    },
    uploadedNotesCount: 24,
    purchasedNotesCount: 12,
    products: [
      {
        id: 'prod_1',
        title: 'AIUB CSE215 Notes',
        dept: 'AIUB • CSE',
        price: 129,
        rating: 4.9,
        reviews: 72,
        salesCount: 142,
        thumbnailUrl:
          'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80',
        status: 'Published',
      },
      {
        id: 'prod_2',
        title: 'BRAC Architecture Portfolio Guide',
        dept: 'BRAC • Architecture',
        price: 159,
        rating: 4.9,
        reviews: 23,
        salesCount: 68,
        thumbnailUrl:
          'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&auto=format&fit=crop&q=80',
        status: 'Published',
      },
      {
        id: 'prod_3',
        title: 'BRAC CSE215 Notes',
        dept: 'BRAC • CSE',
        price: 129,
        original_price: 180,
        rating: 4.7,
        reviews: 145,
        salesCount: 24,
        thumbnailUrl:
          'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&auto=format&fit=crop&q=80',
        status: 'Published',
      },
    ],
  },
];

export function findMockUser(email: string, pass: string): MockUser | null {
  const normalizedEmail = email.trim().toLowerCase();
  const found = MOCK_USERS.find(
    (u) =>
      u.email.toLowerCase() === normalizedEmail &&
      u.password === pass.trim()
  );
  return found || null;
}

export function getMockUserByEmail(email: string): MockUser | null {
  const normalizedEmail = email.trim().toLowerCase();
  return (
    MOCK_USERS.find((u) => u.email.toLowerCase() === normalizedEmail) || null
  );
}


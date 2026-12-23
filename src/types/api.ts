export interface ApiResponse<T> {
  success: boolean;
  message: string;
  status_code: number;
  data: T;
}

export interface ProfileChecklistItemRead {
  id: string;
  title: string;
  description: string;
  weight: number;
  completed: boolean;
  badge_text: string;
}

export interface ProfileCompletionRead {
  percentage: number;
  is_complete: boolean;
  is_profile_approved: boolean;
  is_store_public: boolean;
  status: string;
  approval_status: string;
  completed_count: number;
  total_count: number;
  items: ProfileChecklistItemRead[];
}

export interface ProfileRead {
  id: number;
  user_id: number;
  study_level_id: number | null;
  study_level: string | null;
  institution_id: number | null;
  institution_slug: string | null;
  institution_name: string | null;
  subject_id: number | null;
  department: string | null;
  academic_year: string | null;
  student_id_number: string | null;
  profile_photo: string | null;
  avatar_url: string | null;
  bio: string | null;
  has_store: boolean;
  store_name: string | null;
  store_slug: string | null;
  store_tagline: string | null;
  store_bio: string | null;
  store_banner: string | null;
  store_banner_url: string | null;
  focus_courses: string | null;
  is_store_verified: boolean;
  is_store_published: boolean;
  payout_method: string | null;
  payout_wallet: string | null;
  bank_account_name: string | null;
  bank_account_number: string | null;
  bank_name: string | null;
  bank_district: string | null;
  bank_branch: string | null;
  bank_phone: string | null;
  wallet_balance: number;
  address: string | null;
  city: string | null;
  website_url: string | null;
  facebook_url: string | null;
  linkedin_url: string | null;
}

export interface UserRead {
  id: number;
  full_name: string;
  username: string;
  email: string;
  phone_no: string | null;
  status: 'active' | 'inactive' | 'suspended' | 'pending';
  is_active: boolean;
  is_verified: boolean;
  is_profile_approved: boolean;
  profile_approval_status: string;
  profile_rejection_reason: string | null;
  referral_code: string | null;
  referred_by_user_id: number | null;
  signup_referral_code_id: number | null;
  signup_fee_amount: number;
  registration_payment_status: 'free' | 'payment_required' | 'paid' | string;
  registration_payment_reference: string | null;
  approval_email_sent_at: string | null;
  email_verified_at: string | null;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
  roles: string[];
  profile: ProfileRead | null;
  profile_completion: ProfileCompletionRead | null;
}

export interface SignupInput {
  full_name: string;
  username?: string;
  email: string;
  phone_no?: string;
  password: string;
  confirm_password: string;
  referral_code?: string | null;
  study_level?: string;
  institution_slug?: string;
  institution_id?: number;
}

export interface SignupRead {
  email: string;
  otp_expires_in: number;
  resend_cooldown_seconds: number;
  referral_bonus_amount: number;
  payment_required: boolean;
  signup_fee_amount: number;
  registration_payment_status: string;
  user: UserRead;
}

export interface VerifyOtpRead {
  access_token: string | null;
  refresh_token: string | null;
  token_type: string;
  expires_in: number;
  refresh_expires_in: number;
  payment_required: boolean;
  signup_fee_amount: number;
  registration_payment_status: string;
  user: UserRead;
}

export interface LoginRead {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  refresh_expires_in: number;
  user: UserRead;
}

export interface StudentProfileDetailRead {
  user: UserRead;
  profile: ProfileRead | null;
  profile_completion: ProfileCompletionRead;
}

export interface ProfileMediaRead {
  key: string;
  url: string | null;
  profile: ProfileRead;
  profile_completion: ProfileCompletionRead;
}

export interface UsernameCheckRead {
  username: string;
  available: boolean;
  reason: string | null;
}

export interface StudyLevelRead {
  id: number;
  name: string;
  code: string;
  sort_order: number;
}

export interface DocumentTypeRead {
  id: number;
  name: string;
  slug: string;
  sort_order: number;
}

export interface SubjectRead {
  id: number;
  name: string;
  is_active: boolean;
}

export interface InstitutionRead {
  id: number;
  name: string;
  short_name: string | null;
  slug: string;
  study_level_id: number;
  study_level_code: string | null;
  study_level_name: string | null;
  logo: string | null;
  logo_url: string | null;
  is_popular: boolean;
  is_verified: boolean;
}

export interface ResourceSellerSummaryRead {
  id: number;
  username: string;
  store_slug: string;
  store_name: string;
  avatar_url: string | null;
  university: string | null;
  is_verified: boolean;
  rating: number;
  sales_count: number;
}

export interface ResourceCatalogItemRead {
  id: number;
  slug: string;
  title: string;
  description: string | null;
  university: string | null;
  institution_name: string | null;
  course_code: string | null;
  course_name: string | null;
  department: string | null;
  level: string | null;
  level_code: string | null;
  subject: string | null;
  doc_type: string;
  price: number;
  original_price: number | null;
  rating: number;
  review_count: number;
  sales_count: number;
  downloads_count: number;
  page_count: number | null;
  format: string;
  language: string;
  semester: string | null;
  thumbnail_url: string | null;
  is_trending: boolean;
  is_featured: boolean;
  seller: ResourceSellerSummaryRead;
  created_at: string;
  updated_at: string;
}

export interface ResourceCatalogListData {
  total: number;
  page: number;
  limit: number;
  total_pages: number;
  items: ResourceCatalogItemRead[];
}

export interface FilterFacetCountRead {
  value: string;
  label: string;
  short_name: string | null;
  count: number;
}

export interface ResourceFiltersData {
  total_resources: number;
  price_range: { min: number; max: number };
  universities: FilterFacetCountRead[];
  levels: FilterFacetCountRead[];
  subjects: FilterFacetCountRead[];
  doc_types: FilterFacetCountRead[];
}

export interface ResourceReviewRead {
  id: number;
  reviewer_user_id: number | null;
  reviewer_name: string;
  reviewer_avatar_url?: string | null;
  reviewer_institution: string | null;
  rating: number;
  comment: string;
  is_verified_purchase: boolean;
  created_at: string;
}

export interface ResourceDetailRead extends ResourceCatalogItemRead {
  whats_included: string[];
  preview_pages: string[];
  is_purchased: boolean;
  has_reviewed: boolean;
  reviews: ResourceReviewRead[];
  related_resources: ResourceCatalogItemRead[];
}

export interface ResourcePreviewRead {
  resource_id: number;
  slug: string;
  title: string;
  course_code: string | null;
  university: string | null;
  total_pages: number | null;
  preview_count: number;
  watermark_text: string;
  pages: Array<{ page_number: number; image_url: string; is_watermarked: boolean }>;
}

export interface StoreCardRead {
  id: number;
  username: string;
  store_slug: string;
  store_name: string;
  tagline: string | null;
  bio: string | null;
  avatar_url: string | null;
  banner_url: string | null;
  is_verified: boolean;
  study_level: string | null;
  university: string | null;
  institution_short_name: string | null;
  department: string | null;
  year_level: string | null;
  rating: number;
  review_count: number;
  sales_count: number;
  resources_count: number;
  followers_count: number;
}

export interface AllStoresListData {
  total: number;
  page: number;
  limit: number;
  pages: number;
  items: StoreCardRead[];
}

export interface StoreResourceRead {
  id: number;
  slug: string;
  title: string;
  course_code: string | null;
  course_name: string | null;
  department: string | null;
  doc_type: string;
  description: string | null;
  price: number;
  original_price: number | null;
  page_count: number | null;
  thumbnail_url: string | null;
  sales_count: number;
  downloads_count: number;
  rating: number;
  review_count: number;
  created_at: string;
}

export interface StoreProfilePublicRead extends StoreCardRead {
  owner_name: string;
  focus_courses: string[];
  is_following: boolean;
  doc_type_counts: Record<string, number>;
  joined_at: string;
}

export interface StoreReviewRead {
  id: number;
  reviewer_user_id: number | null;
  reviewer_name: string;
  reviewer_avatar_url?: string | null;
  reviewer_institution: string | null;
  resource_id: number | null;
  resource_title: string | null;
  rating: number;
  comment: string;
  is_verified_purchase: boolean;
  created_at: string;
}

export interface StoreReviewsSummaryRead {
  average_rating: number;
  total_reviews: number;
  positive_percentage: number;
  rating_breakdown: Record<number, number>;
}

export interface MyResourceRead {
  id: number;
  slug: string;
  title: string;
  course_code: string | null;
  course_name: string | null;
  department: string | null;
  doc_type: string;
  description: string | null;
  price: number;
  original_price: number | null;
  page_count: number | null;
  format: string;
  language: string;
  semester: string | null;
  whats_included: string[];
  thumbnail_url: string | null;
  status: string;
  status_label: string;
  rejection_reason: string | null;
  sales_count: number;
  downloads_count: number;
  earnings: number;
  rating_avg: number;
  reviews_count: number;
  moderation_score: number;
  file_original_name: string | null;
  file_size_bytes: number | null;
  created_at: string;
  updated_at: string;
}

export interface DashboardOverviewRead {
  wallet_balance: number;
  total_sales_count: number;
  total_earnings: number;
  published_notes_count: number;
  total_notes_count: number;
  followers_count: number;
  average_rating: number;
  reviews_count: number;
  purchased_notes_count: number;
  pending_withdrawals_amount: number;
  profile_completion_percentage: number;
  is_profile_approved: boolean;
  has_store: boolean;
  is_store_published: boolean;
}

export interface PurchasedLibraryItemRead {
  purchase_id: number;
  resource_id: number;
  slug: string;
  title: string;
  course_code: string | null;
  doc_type: string;
  page_count: number | null;
  thumbnail_url: string | null;
  seller_name: string;
  seller_store_slug: string | null;
  amount_paid: number;
  purchased_at: string;
  download_url: string;
}

export interface AnalyticsSummaryRead {
  total_sales_count: number;
  total_downloads_count: number;
  total_earnings: number;
  average_rating: number;
  notes: Array<{
    resource_id: number;
    slug: string;
    title: string;
    course_code: string | null;
    status: string;
    price: number;
    sales_count: number;
    downloads_count: number;
    earnings: number;
    rating_avg: number;
    reviews_count: number;
  }>;
}

export interface TransactionItemRead {
  id: string;
  kind: 'sale' | 'purchase' | 'withdrawal' | 'payment_attempt';
  title: string;
  amount: number;
  direction: 'credit' | 'debit';
  status: string;
  reference_code: string | null;
  payment_method?: string | null;
  counterparty?: string | null;
  resource_slug?: string | null;
  created_at: string;
}

export interface TransactionHistoryData {
  account_balance: number;
  total: number;
  items: TransactionItemRead[];
}

export interface WithdrawalRead {
  id: number;
  reference_code: string;
  amount: number;
  payout_method: string;
  payout_account: string;
  status: 'Approval Pending' | 'Request Approved' | 'Transfer In Progress' | 'Complete' | string;
  proof_image_url: string | null;
  student_note?: string | null;
  admin_note: string | null;
  created_at: string;
  updated_at: string;
}

export interface WithdrawalListData {
  account_balance: number;
  minimum_withdrawal_amount: number;
  total: number;
  items: WithdrawalRead[];
}

export interface EpsPaymentInitRead {
  payment_id: number | null;
  merchant_transaction_id: string;
  customer_order_id: string;
  eps_transaction_id: string | null;
  redirect_url: string | null;
  amount: number;
  currency: string;
  status: string;
  is_free_unlock: boolean;
  resource_slug: string;
  resource_title: string;
}

export interface EpsPaymentVerifyRead {
  payment_id: number;
  merchant_transaction_id: string;
  customer_order_id: string;
  eps_transaction_id: string | null;
  status: string;
  amount: number;
  currency: string;
  financial_entity: string | null;
  transaction_type: string | null;
  eps_transaction_date: string | null;
  error_message: string | null;
  resource_slug: string;
  resource_title: string;
  unlocked: boolean;
  verified_at: string | null;
}

export interface PaymentHistoryItemRead {
  id: number;
  merchant_transaction_id: string;
  customer_order_id: string;
  eps_transaction_id: string | null;
  gateway: string;
  amount: number;
  currency: string;
  status: string;
  financial_entity: string | null;
  transaction_type: string | null;
  eps_transaction_date: string | null;
  error_message: string | null;
  resource_id: number;
  resource_slug: string;
  resource_title: string;
  verified_at: string | null;
  created_at: string;
}

export interface PromoPopupRead {
  id: number;
  title: string;
  link: string | null;
  image_url: string;
  is_active: boolean;
  updated_at: string;
}

export interface SuggestionCreateInput {
  rating: number;
  description: string;
}

export interface SuggestionRead {
  id: number;
  user_id: number | null;
  user_name: string | null;
  user_email: string | null;
  rating: number;
  description: string;
  created_at: string;
}

export interface BlogAuthorRead {
  id: number;
  name: string;
  username: string;
  role: string;
  university: string | null;
  avatar_url: string | null;
}

export interface BlogPostRead {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  cover_image_url: string | null;
  read_time: string;
  is_published: boolean;
  is_featured: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
  author: BlogAuthorRead;
}

export interface BlogPostDetailRead extends BlogPostRead {
  related_posts: BlogPostRead[];
}

export interface BlogListData {
  total: number;
  page: number;
  limit: number;
  total_pages: number;
  items: BlogPostRead[];
}

export interface ChatbotLinkRead {
  label: string;
  href: string;
}

export interface ChatbotAskRead {
  reply: string;
  matched_code: string | null;
  category: string | null;
  confidence: number;
  links: ChatbotLinkRead[];
  follow_up_questions: string[];
}

export interface ContactCreateInput {
  name: string;
  email: string;
  query: string;
}

export interface ContactRead {
  id: number;
  name: string;
  email: string;
  query: string;
  is_read: boolean;
  created_at: string;
}

export interface NotificationRead {
  id: number;
  kind: string;
  title: string;
  message: string;
  link: string | null;
  is_read: boolean;
  read_at: string | null;
  created_at: string;
}

export interface NotificationListData {
  unread_count: number;
  total: number;
  items: NotificationRead[];
}

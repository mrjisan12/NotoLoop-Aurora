import { baseApi } from '@/store/api/baseApi';
import type {
  AllStoresListData,
  AnalyticsSummaryRead,
  ApiResponse,
  BlogListData,
  BlogPostDetailRead,
  BlogPostRead,
  ChatbotAskRead,
  ContactCreateInput,
  ContactRead,
  DashboardOverviewRead,
  DocumentTypeRead,
  EpsPaymentInitRead,
  EpsPaymentVerifyRead,
  InstitutionRead,
  LoginRead,
  MyResourceRead,
  PaymentHistoryItemRead,
  ProfileMediaRead,
  PromoPopupRead,
  PurchasedLibraryItemRead,
  ResourceCatalogListData,
  ResourceDetailRead,
  ResourceFiltersData,
  ResourcePreviewRead,
  ResourceReviewRead,
  SignupInput,
  SignupRead,
  StoreCardRead,
  StoreProfilePublicRead,
  StoreResourceRead,
  StoreReviewRead,
  StoreReviewsSummaryRead,
  StudentProfileDetailRead,
  StudyLevelRead,
  SubjectRead,
  SuggestionCreateInput,
  SuggestionRead,
  TransactionHistoryData,
  UserRead,
  UsernameCheckRead,
  VerifyOtpRead,
  WithdrawalListData,
  WithdrawalRead,
  NotificationListData,
  NotificationRead,
} from '@/types/api';

export const notoloopApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // ── Auth ──────────────────────────────────────────────────────────────
    signup: builder.mutation<ApiResponse<SignupRead>, SignupInput>({
      query: (body) => ({ url: '/auth/signup', method: 'POST', body }),
    }),
    verifyOtp: builder.mutation<
      ApiResponse<VerifyOtpRead>,
      { email: string; otp: string }
    >({
      query: (body) => ({ url: '/auth/verify-otp', method: 'POST', body }),
      invalidatesTags: ['Auth', 'Profile', 'Dashboard'],
    }),
    resendOtp: builder.mutation<
      ApiResponse<null>,
      { email: string; purpose?: 'signup' | 'reset_password' }
    >({
      query: (body) => ({ url: '/auth/resend-otp', method: 'POST', body }),
    }),
    login: builder.mutation<
      ApiResponse<LoginRead>,
      { identifier: string; password: string }
    >({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      invalidatesTags: ['Auth', 'Profile', 'Dashboard', 'Library'],
    }),
    logout: builder.mutation<ApiResponse<null>, { refresh_token?: string } | void>({
      query: (body) => ({
        url: '/auth/logout',
        method: 'POST',
        body: body || {},
      }),
      invalidatesTags: ['Auth', 'Profile', 'Dashboard', 'Library'],
    }),
    forgotPassword: builder.mutation<ApiResponse<null>, { email: string }>({
      query: (body) => ({ url: '/auth/forgot-password', method: 'POST', body }),
    }),
    resetPassword: builder.mutation<
      ApiResponse<null>,
      {
        email: string;
        otp: string;
        new_password: string;
        confirm_password: string;
      }
    >({
      query: (body) => ({ url: '/auth/reset-password', method: 'POST', body }),
    }),
    changePassword: builder.mutation<
      ApiResponse<LoginRead>,
      {
        current_password: string;
        new_password: string;
        confirm_password: string;
      }
    >({
      query: (body) => ({ url: '/auth/change-password', method: 'POST', body }),
    }),
    getMe: builder.query<UserRead, void>({
      query: () => '/auth/me',
      transformResponse: (res: ApiResponse<UserRead>) => res.data,
      providesTags: ['Auth'],
    }),

    // ── Academic Setup (Long-lived cache) ─────────────────────────────────
    getStudyLevels: builder.query<StudyLevelRead[], void>({
      query: () => '/study-levels',
      transformResponse: (res: ApiResponse<{ items: StudyLevelRead[] }>) =>
        res.data.items,
      keepUnusedDataFor: 300,
      providesTags: ['Academic'],
    }),
    getDocumentTypes: builder.query<DocumentTypeRead[], void>({
      query: () => '/document-types',
      transformResponse: (res: ApiResponse<{ items: DocumentTypeRead[] }>) =>
        res.data.items,
      keepUnusedDataFor: 300,
      providesTags: ['Academic'],
    }),
    getActivePromoPopup: builder.query<PromoPopupRead | null, void>({
      query: () => '/promo-popup',
      transformResponse: (res: ApiResponse<PromoPopupRead | null>) => res.data ?? null,
      keepUnusedDataFor: 60,
    }),
    submitSuggestion: builder.mutation<ApiResponse<SuggestionRead>, SuggestionCreateInput>({
      query: (body) => ({ url: '/suggestions', method: 'POST', body }),
    }),
    getSubjects: builder.query<SubjectRead[], void>({
      query: () => '/subjects',
      transformResponse: (res: ApiResponse<{ items: SubjectRead[] }>) =>
        res.data.items,
      keepUnusedDataFor: 300,
      providesTags: ['Academic'],
    }),
    getInstitutions: builder.query<
      InstitutionRead[],
      { study_level?: string; search?: string; popular_only?: boolean; limit?: number; offset?: number } | void
    >({
      query: (params) => ({
        url: '/institutions',
        params: params || undefined,
      }),
      transformResponse: (res: ApiResponse<{ total: number; items: InstitutionRead[] }>) =>
        res.data.items,
      keepUnusedDataFor: 30,
      providesTags: ['Academic'],
    }),
    getInstitutionsPage: builder.query<
      { total: number; items: InstitutionRead[] },
      { study_level?: string; search?: string; popular_only?: boolean; limit?: number; offset?: number } | void
    >({
      query: (params) => ({
        url: '/institutions',
        params: params || undefined,
      }),
      transformResponse: (res: ApiResponse<{ total: number; items: InstitutionRead[] }>) =>
        res.data,
      keepUnusedDataFor: 30,
      providesTags: ['Academic'],
    }),
    suggestInstitution: builder.mutation<
      ApiResponse<InstitutionRead>,
      { name: string; short_name?: string; study_level: string }
    >({
      query: (body) => ({ url: '/institutions/suggest', method: 'POST', body }),
      invalidatesTags: ['Academic'],
    }),

    // ── Student Profile & Store Setup ─────────────────────────────────────
    getMyProfile: builder.query<StudentProfileDetailRead, void>({
      query: () => '/users/me/profile',
      transformResponse: (res: ApiResponse<StudentProfileDetailRead>) => res.data,
      providesTags: ['Profile'],
    }),
    updateMyProfile: builder.mutation<
      ApiResponse<StudentProfileDetailRead>,
      Record<string, unknown>
    >({
      query: (body) => ({ url: '/users/me/profile', method: 'PATCH', body }),
      invalidatesTags: ['Profile', 'Auth', 'Dashboard', 'Stores'],
    }),
    uploadMyAvatar: builder.mutation<ApiResponse<ProfileMediaRead>, FormData>({
      query: (formData) => ({
        url: '/users/me/avatar',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Profile', 'Auth', 'Stores'],
    }),
    uploadMyStoreBanner: builder.mutation<ApiResponse<ProfileMediaRead>, FormData>({
      query: (formData) => ({
        url: '/users/me/store-banner',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Profile', 'Auth', 'Stores'],
    }),
    updateMyPayout: builder.mutation<
      ApiResponse<StudentProfileDetailRead>,
      Record<string, unknown>
    >({
      query: (body) => ({ url: '/users/me/payout', method: 'PUT', body }),
      invalidatesTags: ['Profile', 'Auth', 'Withdrawals'],
    }),
    setupMyStore: builder.mutation<
      ApiResponse<StudentProfileDetailRead>,
      Record<string, unknown>
    >({
      query: (body) => ({ url: '/users/me/store', method: 'POST', body }),
      invalidatesTags: ['Profile', 'Auth', 'Dashboard', 'Stores', 'StoreDetail'],
    }),
    toggleStoreVisibility: builder.mutation<
      ApiResponse<StudentProfileDetailRead>,
      { is_store_published: boolean }
    >({
      query: (body) => ({
        url: '/users/me/store/visibility',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Profile', 'Dashboard', 'Stores', 'StoreDetail', 'Resources'],
    }),
    checkUsername: builder.query<UsernameCheckRead, string>({
      query: (username) => ({
        url: '/users/check-username',
        params: { username },
      }),
      transformResponse: (res: ApiResponse<UsernameCheckRead>) => res.data,
      keepUnusedDataFor: 15,
    }),

    // ── Public Catalog & Note Reviews ─────────────────────────────────────
    getResources: builder.query<
      ResourceCatalogListData,
      Record<string, string | number | string[] | undefined> | void
    >({
      query: (params) => ({
        url: '/resources',
        params: params || undefined,
      }),
      transformResponse: (res: ApiResponse<ResourceCatalogListData>) => res.data,
      keepUnusedDataFor: 45,
      providesTags: ['Resources'],
    }),
    getTrendingResources: builder.query<
      ResourceCatalogListData['items'],
      { limit?: number; featured_only?: boolean } | void
    >({
      query: (params) => ({
        url: '/resources/trending',
        params: params || undefined,
      }),
      transformResponse: (
        res: ApiResponse<{ total: number; items: ResourceCatalogListData['items'] }>
      ) => res.data.items,
      keepUnusedDataFor: 60,
      providesTags: ['Resources'],
    }),
    getResourceFilters: builder.query<ResourceFiltersData, void>({
      query: () => '/resources/filters',
      transformResponse: (res: ApiResponse<ResourceFiltersData>) => res.data,
      keepUnusedDataFor: 120,
      providesTags: ['Resources'],
    }),
    getResourceBySlug: builder.query<ResourceDetailRead, string>({
      query: (slug) => `/resources/${encodeURIComponent(slug)}`,
      transformResponse: (res: ApiResponse<ResourceDetailRead>) => res.data,
      providesTags: (_result, _err, slug) => [{ type: 'ResourceDetail', id: slug }],
    }),
    getResourcePreview: builder.query<ResourcePreviewRead, string>({
      query: (slug) => `/resources/${encodeURIComponent(slug)}/preview`,
      transformResponse: (res: ApiResponse<ResourcePreviewRead>) => res.data,
      keepUnusedDataFor: 120,
    }),
    submitResourceReview: builder.mutation<
      ApiResponse<{ resource_slug: string; rating_avg: number; reviews_count: number; review: ResourceReviewRead }>,
      { slug: string; rating: number; comment: string }
    >({
      query: ({ slug, ...body }) => ({
        url: `/resources/${encodeURIComponent(slug)}/reviews`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (_res, _err, { slug }) => [
        { type: 'ResourceDetail', id: slug },
        'Resources',
        'StoreReviews',
      ],
    }),
    updateResourceReview: builder.mutation<
      ApiResponse<{ resource_slug: string; rating_avg: number; reviews_count: number; review: ResourceReviewRead }>,
      { slug: string; reviewId: number; rating?: number; comment?: string }
    >({
      query: ({ slug, reviewId, ...body }) => ({
        url: `/resources/${encodeURIComponent(slug)}/reviews/${reviewId}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: (_res, _err, { slug }) => [
        { type: 'ResourceDetail', id: slug },
        'Resources',
        'StoreReviews',
      ],
    }),
    deleteResourceReview: builder.mutation<
      ApiResponse<{ resource_slug: string; review_id: number; rating_avg: number; reviews_count: number }>,
      { slug: string; reviewId: number }
    >({
      query: ({ slug, reviewId }) => ({
        url: `/resources/${encodeURIComponent(slug)}/reviews/${reviewId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_res, _err, { slug }) => [
        { type: 'ResourceDetail', id: slug },
        'Resources',
        'StoreReviews',
      ],
    }),

    // ── Public Storefronts & Store Reviews ────────────────────────────────
    getStores: builder.query<
      AllStoresListData,
      {
        study_level?: string;
        institution?: string;
        search?: string;
        sort?: 'popular' | 'rating' | 'sales' | 'newest';
        page?: number;
        limit?: number;
      } | void
    >({
      query: (params) => ({
        url: '/stores',
        params: params || undefined,
      }),
      transformResponse: (res: ApiResponse<AllStoresListData>) => res.data,
      keepUnusedDataFor: 60,
      providesTags: ['Stores'],
    }),
    getPopularStores: builder.query<
      StoreCardRead[],
      { study_level?: string; institution?: string; search?: string; limit?: number } | void
    >({
      query: (params) => ({
        url: '/stores/popular',
        params: params || undefined,
      }),
      transformResponse: (res: ApiResponse<{ total: number; items: StoreCardRead[] }>) =>
        res.data.items,
      keepUnusedDataFor: 60,
      providesTags: ['Stores'],
    }),
    getStoreProfile: builder.query<StoreProfilePublicRead, string>({
      query: (username) => `/stores/${encodeURIComponent(username)}`,
      transformResponse: (res: ApiResponse<StoreProfilePublicRead>) => res.data,
      providesTags: (_res, _err, username) => [{ type: 'StoreDetail', id: username }],
    }),
    getStoreResources: builder.query<
      { store_username: string; total: number; items: StoreResourceRead[] },
      { username: string; doc_type?: string; search?: string; sort?: string; page?: number; limit?: number }
    >({
      query: ({ username, ...params }) => ({
        url: `/stores/${encodeURIComponent(username)}/resources`,
        params,
      }),
      transformResponse: (
        res: ApiResponse<{ store_username: string; total: number; items: StoreResourceRead[] }>
      ) => res.data,
      providesTags: (_res, _err, { username }) => [{ type: 'StoreDetail', id: username }],
    }),
    getStoreReviews: builder.query<
      { store_username: string; summary: StoreReviewsSummaryRead; total: number; items: StoreReviewRead[] },
      { username: string; page?: number; limit?: number }
    >({
      query: ({ username, ...params }) => ({
        url: `/stores/${encodeURIComponent(username)}/reviews`,
        params,
      }),
      transformResponse: (
        res: ApiResponse<{
          store_username: string;
          summary: StoreReviewsSummaryRead;
          total: number;
          items: StoreReviewRead[];
        }>
      ) => res.data,
      providesTags: (_res, _err, { username }) => [{ type: 'StoreReviews', id: username }],
    }),
    followStore: builder.mutation<
      ApiResponse<{ store_username: string; is_following: boolean; followers_count: number }>,
      string
    >({
      query: (username) => ({
        url: `/stores/${encodeURIComponent(username)}/follow`,
        method: 'POST',
      }),
      invalidatesTags: (_res, _err, username) => [
        { type: 'StoreDetail', id: username },
        'Stores',
      ],
    }),
    unfollowStore: builder.mutation<
      ApiResponse<{ store_username: string; is_following: boolean; followers_count: number }>,
      string
    >({
      query: (username) => ({
        url: `/stores/${encodeURIComponent(username)}/follow`,
        method: 'DELETE',
      }),
      invalidatesTags: (_res, _err, username) => [
        { type: 'StoreDetail', id: username },
        'Stores',
      ],
    }),
    submitStoreReview: builder.mutation<
      ApiResponse<{ store_username: string; summary: StoreReviewsSummaryRead; review: StoreReviewRead }>,
      { username: string; rating: number; comment: string }
    >({
      query: ({ username, ...body }) => ({
        url: `/stores/${encodeURIComponent(username)}/reviews`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (_res, _err, { username }) => [
        { type: 'StoreReviews', id: username },
        { type: 'StoreDetail', id: username },
        'Stores',
      ],
    }),
    updateStoreReview: builder.mutation<
      ApiResponse<{ store_username: string; summary: StoreReviewsSummaryRead; review: StoreReviewRead }>,
      { username: string; reviewId: number; rating?: number; comment?: string }
    >({
      query: ({ username, reviewId, ...body }) => ({
        url: `/stores/${encodeURIComponent(username)}/reviews/${reviewId}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: (_res, _err, { username }) => [
        { type: 'StoreReviews', id: username },
        { type: 'StoreDetail', id: username },
        'Stores',
      ],
    }),
    deleteStoreReview: builder.mutation<
      ApiResponse<StoreReviewsSummaryRead>,
      { username: string; reviewId: number }
    >({
      query: ({ username, reviewId }) => ({
        url: `/stores/${encodeURIComponent(username)}/reviews/${reviewId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_res, _err, { username }) => [
        { type: 'StoreReviews', id: username },
        { type: 'StoreDetail', id: username },
        'Stores',
      ],
    }),

    // ── Creator My Resources ──────────────────────────────────────────────
    getMyResources: builder.query<
      { total: number; items: MyResourceRead[] },
      { status?: string; search?: string } | void
    >({
      query: (params) => ({
        url: '/my-resources',
        params: params || undefined,
      }),
      transformResponse: (
        res: ApiResponse<{ total: number; items: MyResourceRead[] }>
      ) => res.data,
      providesTags: ['MyResources'],
    }),
    createMyResource: builder.mutation<ApiResponse<MyResourceRead>, FormData>({
      query: (formData) => ({
        url: '/my-resources',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['MyResources', 'Dashboard', 'Analytics', 'Resources'],
    }),
    updateMyResource: builder.mutation<
      ApiResponse<MyResourceRead>,
      { resourceId: number; body: FormData | Record<string, unknown> }
    >({
      query: ({ resourceId, body }) => ({
        url: `/my-resources/${resourceId}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['MyResources', 'Dashboard', 'Analytics', 'Resources'],
    }),
    deleteMyResource: builder.mutation<ApiResponse<{ resource_id: number }>, number>({
      query: (resourceId) => ({
        url: `/my-resources/${resourceId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['MyResources', 'Dashboard', 'Analytics', 'Resources'],
    }),
    getMyResourceDownload: builder.query<{ download_url: string; filename: string }, number>({
      query: (resourceId) => `/my-resources/${resourceId}/download`,
      transformResponse: (
        res: ApiResponse<{ download_url: string; filename: string }>
      ) => res.data,
    }),

    // ── Student Dashboard, Library, Analytics, Transactions, Withdrawals ─
    getDashboardOverview: builder.query<DashboardOverviewRead, void>({
      query: () => '/users/me/dashboard',
      transformResponse: (res: ApiResponse<DashboardOverviewRead>) => res.data,
      providesTags: ['Dashboard'],
    }),
    getPurchasedLibrary: builder.query<PurchasedLibraryItemRead[], void>({
      query: () => '/users/me/library',
      transformResponse: (
        res: ApiResponse<{ total: number; items: PurchasedLibraryItemRead[] }>
      ) => res.data.items,
      providesTags: ['Library'],
    }),
    getCreatorAnalytics: builder.query<AnalyticsSummaryRead, void>({
      query: () => '/users/me/analytics',
      transformResponse: (res: ApiResponse<AnalyticsSummaryRead>) => res.data,
      providesTags: ['Analytics'],
    }),
    getTransactions: builder.query<TransactionHistoryData, void>({
      query: () => '/users/me/transactions',
      transformResponse: (res: ApiResponse<TransactionHistoryData>) => res.data,
      providesTags: ['Transactions'],
    }),
    getWithdrawals: builder.query<WithdrawalListData, void>({
      query: () => '/users/me/withdrawals',
      transformResponse: (res: ApiResponse<WithdrawalListData>) => res.data,
      providesTags: ['Withdrawals'],
    }),
    createWithdrawal: builder.mutation<
      ApiResponse<WithdrawalRead>,
      { amount: number; policy_acknowledged: boolean; student_note?: string | null }
    >({
      query: (body) => ({
        url: '/users/me/withdrawals',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Withdrawals', 'Dashboard', 'Transactions', 'Profile'],
    }),

    // ── Student Notifications ─────────────────────────────────────────────
    getMyNotifications: builder.query<NotificationListData, void>({
      query: () => '/users/me/notifications',
      transformResponse: (res: ApiResponse<NotificationListData>) => res.data,
      providesTags: ['Notifications'],
    }),
    markNotificationRead: builder.mutation<ApiResponse<NotificationRead>, number>({
      query: (id) => ({
        url: `/users/me/notifications/${id}/read`,
        method: 'POST',
      }),
      invalidatesTags: ['Notifications'],
    }),
    markAllNotificationsRead: builder.mutation<ApiResponse<{ updated: number }>, void>({
      query: () => ({
        url: '/users/me/notifications/read-all',
        method: 'POST',
      }),
      invalidatesTags: ['Notifications'],
    }),

    // ── EPS Payment Gateway ───────────────────────────────────────────────
    initEpsPayment: builder.mutation<
      ApiResponse<EpsPaymentInitRead>,
      { resource_slug: string }
    >({
      query: (body) => ({ url: '/payments/eps/init', method: 'POST', body }),
      invalidatesTags: ['Dashboard', 'Transactions', 'Library', 'ResourceDetail'],
    }),
    verifyEpsPayment: builder.query<
      EpsPaymentVerifyRead,
      { merchant_transaction_id: string; callback_status?: string }
    >({
      query: (params) => ({
        url: '/payments/eps/verify',
        params,
      }),
      transformResponse: (res: ApiResponse<EpsPaymentVerifyRead>) => res.data,
      providesTags: ['Transactions', 'Library', 'ResourceDetail'],
    }),
    getPaymentHistory: builder.query<
      { total: number; items: PaymentHistoryItemRead[] },
      void
    >({
      query: () => '/payments/history',
      transformResponse: (
        res: ApiResponse<{ total: number; items: PaymentHistoryItemRead[] }>
      ) => res.data,
      providesTags: ['Transactions'],
    }),

    // ── Academic Blogs (Public + Student Author CRUD) ────────────────────────
    getBlogs: builder.query<
      BlogListData,
      { search?: string; category?: string; tag?: string; page?: number; limit?: number } | void
    >({
      query: (params) => ({
        url: '/blogs',
        params: params || undefined,
      }),
      transformResponse: (res: ApiResponse<BlogListData>) => res.data,
      keepUnusedDataFor: 60,
      providesTags: ['Blogs'],
    }),
    getBlogBySlug: builder.query<BlogPostDetailRead, string>({
      query: (slug) => `/blogs/${encodeURIComponent(slug)}`,
      transformResponse: (res: ApiResponse<BlogPostDetailRead>) => res.data,
      keepUnusedDataFor: 60,
      providesTags: (_res, _err, slug) => [{ type: 'Blogs', id: slug }],
    }),
    getMyBlogs: builder.query<BlogPostRead[], void>({
      query: () => '/my-blogs',
      transformResponse: (res: ApiResponse<BlogPostRead[]>) => res.data,
      keepUnusedDataFor: 60,
      providesTags: ['MyBlogs'],
    }),
    createMyBlog: builder.mutation<ApiResponse<BlogPostRead>, FormData>({
      query: (formData) => ({
        url: '/my-blogs',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['MyBlogs', 'Blogs'],
    }),
    updateMyBlog: builder.mutation<
      ApiResponse<BlogPostRead>,
      { blogId: number; formData: FormData }
    >({
      query: ({ blogId, formData }) => ({
        url: `/my-blogs/${blogId}`,
        method: 'PATCH',
        body: formData,
      }),
      invalidatesTags: ['MyBlogs', 'Blogs'],
    }),
    deleteMyBlog: builder.mutation<ApiResponse<null>, number>({
      query: (blogId) => ({
        url: `/my-blogs/${blogId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['MyBlogs', 'Blogs'],
    }),
    askChatbot: builder.mutation<ApiResponse<ChatbotAskRead>, { message: string }>({
      query: (body) => ({
        url: '/chatbot/ask',
        method: 'POST',
        body,
      }),
    }),
    submitContact: builder.mutation<ApiResponse<ContactRead>, ContactCreateInput>({
      query: (body) => ({
        url: '/contact',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useSignupMutation,
  useVerifyOtpMutation,
  useResendOtpMutation,
  useLoginMutation,
  useLogoutMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useGetMeQuery,
  useLazyGetMeQuery,
  useGetStudyLevelsQuery,
  useGetDocumentTypesQuery,
  useGetActivePromoPopupQuery,
  useGetSubjectsQuery,
  useGetInstitutionsQuery,
  useGetInstitutionsPageQuery,
  useSuggestInstitutionMutation,
  useSubmitSuggestionMutation,
  useGetMyProfileQuery,
  useUpdateMyProfileMutation,
  useUploadMyAvatarMutation,
  useUploadMyStoreBannerMutation,
  useUpdateMyPayoutMutation,
  useSetupMyStoreMutation,
  useToggleStoreVisibilityMutation,
  useLazyCheckUsernameQuery,
  useGetResourcesQuery,
  useGetTrendingResourcesQuery,
  useGetResourceFiltersQuery,
  useGetResourceBySlugQuery,
  useGetResourcePreviewQuery,
  useSubmitResourceReviewMutation,
  useUpdateResourceReviewMutation,
  useDeleteResourceReviewMutation,
  useGetStoresQuery,
  useGetPopularStoresQuery,
  useGetStoreProfileQuery,
  useGetStoreResourcesQuery,
  useGetStoreReviewsQuery,
  useFollowStoreMutation,
  useUnfollowStoreMutation,
  useSubmitStoreReviewMutation,
  useUpdateStoreReviewMutation,
  useDeleteStoreReviewMutation,
  useGetMyResourcesQuery,
  useCreateMyResourceMutation,
  useUpdateMyResourceMutation,
  useDeleteMyResourceMutation,
  useLazyGetMyResourceDownloadQuery,
  useGetDashboardOverviewQuery,
  useGetPurchasedLibraryQuery,
  useGetCreatorAnalyticsQuery,
  useGetTransactionsQuery,
  useGetWithdrawalsQuery,
  useCreateWithdrawalMutation,
  useGetMyNotificationsQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
  useInitEpsPaymentMutation,
  useVerifyEpsPaymentQuery,
  useGetPaymentHistoryQuery,
  useGetBlogsQuery,
  useGetBlogBySlugQuery,
  useGetMyBlogsQuery,
  useCreateMyBlogMutation,
  useUpdateMyBlogMutation,
  useDeleteMyBlogMutation,
  useAskChatbotMutation,
  useSubmitContactMutation,
} = notoloopApi;

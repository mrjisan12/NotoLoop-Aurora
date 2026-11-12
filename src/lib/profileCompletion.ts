import { MockUser } from './mockUsers';

export interface ProfileChecklistItem {
  id: string;
  title: string;
  description: string;
  weight: number;
  completed: boolean;
  badgeText: string;
}

export interface ProfileCompletionSummary {
  percentage: number;
  isComplete: boolean;
  status: 'active' | 'pending';
  completedCount: number;
  totalCount: number;
  items: ProfileChecklistItem[];
  nextPendingItem?: ProfileChecklistItem;
}

export function getProfileCompletion(user: MockUser | null): ProfileCompletionSummary {
  if (!user) {
    return {
      percentage: 0,
      isComplete: false,
      status: 'pending',
      completedCount: 0,
      totalCount: 6,
      items: [],
    };
  }

  const hasAcademic = Boolean(
    user.name?.trim() &&
    user.university?.trim() &&
    user.department?.trim() &&
    user.year?.trim()
  );

  const hasContact = Boolean(
    user.email?.includes('@') &&
    Boolean(user.phone?.trim())
  );

  const hasAvatar = Boolean(
    (user.avatarUrl && user.avatarUrl.length > 5) ||
    (user.avatar && user.avatar.length > 5)
  );

  const hasStore = Boolean(
    (user.store_info?.name?.trim() || user.storeName?.trim()) &&
    (user.store_info?.bio?.trim() || (user as any).bio?.trim())
  );

  const hasPayout = Boolean(
    (user.store_info?.payout_method === 'Bank Account' &&
      (user.store_info?.bank_account?.account_number?.trim() ||
        (user as any).bank_account?.account_number?.trim())) ||
    user.store_info?.payout_wallet?.trim() ||
    (user as any).payout_wallet?.trim()
  );

  const hasStudentId = Boolean(
    user.student_id_number?.trim() ||
    (user as any).student_id?.trim()
  );

  const items: ProfileChecklistItem[] = [
    {
      id: 'academic',
      title: 'Academic Details',
      description: `${user.university || 'University'} • ${user.department || 'Dept'}`,
      weight: 20,
      completed: hasAcademic,
      badgeText: '+20%',
    },
    {
      id: 'contact',
      title: 'Verified Student Contact',
      description: user.phone ? `${user.email} • ${user.phone}` : 'Add phone number for SMS alerts',
      weight: 20,
      completed: hasContact,
      badgeText: '+20%',
    },
    {
      id: 'avatar',
      title: 'Profile Photo / Avatar',
      description: hasAvatar ? 'Custom student photo uploaded' : 'Upload recognizable student avatar',
      weight: 15,
      completed: hasAvatar,
      badgeText: '+15%',
    },
    {
      id: 'store',
      title: 'Study Hub & Store Identity',
      description: hasStore
        ? (user.store_info?.name || user.storeName || 'Study Hub Configured')
        : 'Set Hub Name & brief description for peers',
      weight: 20,
      completed: hasStore,
      badgeText: '+20%',
    },
    {
      id: 'payout',
      title: 'Receiving Payment Account',
      description: hasPayout
        ? `${user.store_info?.payout_method || 'Payout Set'}: ${
            user.store_info?.payout_method === 'Bank Account'
              ? `${user.store_info?.bank_account?.bank_name || 'Bank'} (${user.store_info?.bank_account?.account_number || ''})`
              : user.store_info?.payout_wallet || (user as any).payout_wallet || ''
          }`
        : 'Set up bKash, Nagad or Bank Account to receive payouts',
      weight: 15,
      completed: hasPayout,
      badgeText: '+15%',
    },
    {
      id: 'student_id',
      title: 'Student ID Verification',
      description: hasStudentId
        ? `ID: ${user.student_id_number || (user as any).student_id}`
        : 'Provide your official university student ID number',
      weight: 10,
      completed: hasStudentId,
      badgeText: '+10%',
    },
  ];

  const completedCount = items.filter((i) => i.completed).length;
  const percentage = items.reduce((acc, curr) => (curr.completed ? acc + curr.weight : acc), 0);
  const isComplete = percentage >= 100;
  const status: 'active' | 'pending' = isComplete ? 'active' : 'pending';
  const nextPendingItem = items.find((i) => !i.completed);

  return {
    percentage: Math.min(percentage, 100),
    isComplete,
    status,
    completedCount,
    totalCount: items.length,
    items,
    nextPendingItem,
  };
}


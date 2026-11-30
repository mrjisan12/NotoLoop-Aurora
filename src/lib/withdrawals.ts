export type WithdrawStatus = 'Pending' | 'Approved' | 'Sent';

export interface WithdrawHistoryItem {
  id: string;
  requestedAt: string;
  amount: number;
  method: 'bKash' | 'Nagad' | 'Bank Account';
  accountLabel: string;
  status: WithdrawStatus;
  timelineNote: string;
  referenceCode?: string;
}

export const MIN_WITHDRAW_AMOUNT = 100;

export const INITIAL_DEMO_WITHDRAWALS: WithdrawHistoryItem[] = [
  {
    id: 'WD-20419',
    requestedAt: 'Nov 30, 2026 • 06:40 PM',
    amount: 850,
    method: 'bKash',
    accountLabel: 'bKash Personal • 01794***910',
    status: 'Pending',
    timelineNote: 'Waiting for Admin Panel approval',
  },
  {
    id: 'WD-20405',
    requestedAt: 'Nov 29, 2026 • 02:15 PM',
    amount: 1200,
    method: 'bKash',
    accountLabel: 'bKash Personal • 01794***910',
    status: 'Approved',
    timelineNote: 'Approved by Admin • Payout arriving within 4–6 hours',
  },
  {
    id: 'WD-20382',
    requestedAt: 'Nov 24, 2026 • 11:10 AM',
    amount: 4500,
    method: 'Bank Account',
    accountLabel: 'BRAC Bank • ****4821',
    status: 'Sent',
    timelineNote: 'Disbursed to bank account within 5 hrs of approval',
    referenceCode: 'TXN-BRAC-88412',
  },
  {
    id: 'WD-20351',
    requestedAt: 'Nov 16, 2026 • 04:55 PM',
    amount: 3200,
    method: 'Nagad',
    accountLabel: 'Nagad Wallet • 01794***910',
    status: 'Sent',
    timelineNote: 'Delivered to Nagad wallet within 4 hrs of approval',
    referenceCode: 'NGD-902314',
  },
  {
    id: 'WD-20312',
    requestedAt: 'Nov 05, 2026 • 09:30 AM',
    amount: 4800,
    method: 'bKash',
    accountLabel: 'bKash Personal • 01794***910',
    status: 'Sent',
    timelineNote: 'Delivered to bKash account within 4–6 hrs of approval',
    referenceCode: 'BKS-771905',
  },
];

export const DEMO_COMMITTED_TOTAL = INITIAL_DEMO_WITHDRAWALS.reduce(
  (sum, item) => sum + item.amount,
  0
);

export interface WithdrawStoreSnapshot {
  history: WithdrawHistoryItem[];
  userRequestedAmount: number;
}

const INITIAL_SNAPSHOT: WithdrawStoreSnapshot = {
  history: INITIAL_DEMO_WITHDRAWALS,
  userRequestedAmount: 0,
};

let currentSnapshot: WithdrawStoreSnapshot = INITIAL_SNAPSHOT;
const listeners = new Set<() => void>();

export function subscribeWithdrawStore(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getWithdrawSnapshot(): WithdrawStoreSnapshot {
  return currentSnapshot;
}

export function getServerWithdrawSnapshot(): WithdrawStoreSnapshot {
  return INITIAL_SNAPSHOT;
}

export function addWithdrawRecord(record: WithdrawHistoryItem): void {
  currentSnapshot = {
    history: [record, ...currentSnapshot.history],
    userRequestedAmount: currentSnapshot.userRequestedAmount + record.amount,
  };
  listeners.forEach((listener) => listener());
}

export function calculateWithdrawBalances(
  totalEarned: number,
  snapshot: WithdrawStoreSnapshot
) {
  const sentTotal = snapshot.history
    .filter((item) => item.status === 'Sent')
    .reduce((acc, item) => acc + item.amount, 0);
  const approvedTotal = snapshot.history
    .filter((item) => item.status === 'Approved')
    .reduce((acc, item) => acc + item.amount, 0);
  const pendingTotal = snapshot.history
    .filter((item) => item.status === 'Pending')
    .reduce((acc, item) => acc + item.amount, 0);

  const availableBalance =
    totalEarned >= DEMO_COMMITTED_TOTAL
      ? Math.max(0, totalEarned - DEMO_COMMITTED_TOTAL - snapshot.userRequestedAmount)
      : Math.max(0, totalEarned - snapshot.userRequestedAmount);

  return {
    sentTotal,
    approvedTotal,
    pendingTotal,
    availableBalance,
  };
}

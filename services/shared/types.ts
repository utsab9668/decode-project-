export type User = {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  twoFactorEnabled: boolean;
  kycStatus: 'pending' | 'approved' | 'rejected';
};

export type Expense = {
  id: string;
  userId: string;
  category: string;
  amount: number;
  date: string;
  notes?: string;
};

import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4100';

export type UserProfile = {
  netWorth: number;
  monthlySavings: number;
  expenseHealth: number;
  aiSuggestions: number;
  nepseHoldings: number;
  savingsGoal: number;
};

export type AuthUser = {
  id: string;
  email: string;
  name: string;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
  profile: UserProfile;
  isNew: boolean;
};

const client = axios.create({
  baseURL: `${API_BASE}/api/auth`,
  headers: { 'Content-Type': 'application/json' },
});

export async function login(email: string, password: string) {
  const { data } = await client.post<AuthResponse>('/login', { email, password });
  return data;
}

export async function signup(name: string, email: string, password: string) {
  const { data } = await client.post<AuthResponse>('/signup', { name, email, password });
  return data;
}

export async function fetchMe(token: string) {
  const { data } = await client.get<{ user: AuthUser; profile: UserProfile; isNew: boolean }>('/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
}

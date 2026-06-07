const TOKEN_KEY = 'finmate_token';
const USER_KEY = 'finmate_user';
const PROFILE_KEY = 'finmate_profile';
const IS_NEW_KEY = 'finmate_is_new';

export function setAuthSession(token: string, user: object, profile: object, isNew: boolean) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  localStorage.setItem(IS_NEW_KEY, String(isNew));
  document.cookie = `finmate_token=${encodeURIComponent(token)}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
}

export function clearAuthSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(PROFILE_KEY);
  localStorage.removeItem(IS_NEW_KEY);
  document.cookie = 'finmate_token=; path=/; max-age=0';
}

export function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser<T>() {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(USER_KEY);
  return raw ? (JSON.parse(raw) as T) : null;
}

export function getStoredProfile<T>() {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(PROFILE_KEY);
  return raw ? (JSON.parse(raw) as T) : null;
}

export function getStoredIsNew() {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(IS_NEW_KEY) === 'true';
}

import { Router } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import speakeasy from 'speakeasy';

const router = Router();
const jwtSecret = process.env.JWT_SECRET || 'FINMATE_SECRET';

export type UserProfile = {
  netWorth: number;
  monthlySavings: number;
  expenseHealth: number;
  aiSuggestions: number;
  nepseHoldings: number;
  savingsGoal: number;
};

type StoredUser = {
  id: string;
  email: string;
  name: string;
  password: string;
  role: 'user' | 'admin';
  isNew: boolean;
  profile: UserProfile;
};

const usersByEmail = new Map<string, StoredUser>();

function emptyProfile(): UserProfile {
  return {
    netWorth: 0,
    monthlySavings: 0,
    expenseHealth: 0,
    aiSuggestions: 0,
    nepseHoldings: 0,
    savingsGoal: 0,
  };
}

function publicUser(user: StoredUser) {
  return { id: user.id, email: user.email, name: user.name };
}

function authResponse(user: StoredUser, isNew: boolean) {
  const token = jwt.sign({ sub: user.id, email: user.email, role: user.role }, jwtSecret, { expiresIn: '7d' });
  return {
    token,
    user: publicUser(user),
    profile: user.profile,
    isNew,
  };
}

function findUserById(id: string) {
  for (const user of usersByEmail.values()) {
    if (user.id === id) return user;
  }
  return undefined;
}

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID || 'google-client-id',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'google-client-secret',
      callbackURL: '/api/auth/google/callback',
    },
    (_accessToken, _refreshToken, profile, done) => {
      return done(null, { id: profile.id, email: profile.emails?.[0]?.value, name: profile.displayName });
    }
  )
);

router.post('/signup', async (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  if (usersByEmail.has(email)) {
    return res.status(409).json({ error: 'Email already registered' });
  }
  const hashedPassword = await bcrypt.hash(password, 12);
  const user: StoredUser = {
    id: `user_${Date.now()}`,
    email,
    name: name || email.split('@')[0],
    password: hashedPassword,
    role: 'user',
    isNew: true,
    profile: emptyProfile(),
  };
  usersByEmail.set(email, user);
  res.status(201).json(authResponse(user, true));
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  const user = usersByEmail.get(email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const isNew = user.isNew;
  user.isNew = false;
  res.json(authResponse(user, isNew));
});

router.get('/me', (req, res) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    const payload = jwt.verify(auth.slice(7), jwtSecret) as { sub: string };
    const user = findUserById(payload.sub);
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    res.json({ user: publicUser(user), profile: user.profile, isNew: user.isNew });
  } catch {
    res.status(401).json({ error: 'Unauthorized' });
  }
});

router.post('/2fa/setup', (_req, res) => {
  const secret = speakeasy.generateSecret({ length: 20 });
  res.json({ secret: secret.base32, otpauthUrl: secret.otpauth_url });
});

router.post('/2fa/verify', (req, res) => {
  const { token, secret } = req.body;
  const verified = speakeasy.totp.verify({ secret, encoding: 'base32', token });
  res.json({ verified });
});

router.post('/forgot-password', (_req, res) => {
  res.json({ message: 'Password reset link sent to your email when integrated.' });
});

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { failureRedirect: '/login' }), (_req, res) => {
  res.redirect(process.env.FRONTEND_URL || 'http://localhost:3000');
});

export default router;

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  failedAttempts: number;
  isLockedOut: boolean;
  lockoutRemaining: number;
  pendingEmail: string | null;
  login: (email: string, password: string, rememberMe: boolean) => { success: boolean; requires2FA?: boolean; error?: string };
  verify2FA: (code: string) => boolean;
  instantLogin: (role?: UserRole) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  isIdleExpired: boolean;
  acknowledgeIdleExpired: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USERS: Record<UserRole, User> = {
  'Analyst': {
    id: 'u-101',
    name: 'Atharva Purohit',
    email: 'analyst@varion.security',
    role: 'Analyst',
    avatar: 'AP'
  },
  'Team Lead': {
    id: 'u-102',
    name: 'Sarah Connor',
    email: 'lead@varion.security',
    role: 'Team Lead',
    avatar: 'SC'
  },
  'Admin': {
    id: 'u-103',
    name: 'Marcus Vance',
    email: 'admin@varion.security',
    role: 'Admin',
    avatar: 'MV'
  }
};

const LOCKOUT_THRESHOLD = 5;
const LOCKOUT_DURATION_SEC = 120; // 2 minutes lockout
const IDLE_TIMEOUT_SEC = 120;     // 2 minutes idle demo expiration

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('varion_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // User state
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('varion_user');
    return saved ? JSON.parse(saved) : DEMO_USERS['Analyst']; // default logged in as Analyst for convenient hackathon demo
  });

  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  const [failedAttempts, setFailedAttempts] = useState<number>(0);
  const [lockoutRemaining, setLockoutRemaining] = useState<number>(0);
  const [isIdleExpired, setIsIdleExpired] = useState<boolean>(false);

  // Apply theme class to document
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('varion_theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  // Lockout countdown timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (lockoutRemaining > 0) {
      timer = setInterval(() => {
        setLockoutRemaining(prev => {
          if (prev <= 1) {
            setFailedAttempts(0);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [lockoutRemaining]);

  // Idle timeout timer
  useEffect(() => {
    if (!user) return;

    let idleTimer: NodeJS.Timeout;

    const resetTimer = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        setIsIdleExpired(true);
      }, IDLE_TIMEOUT_SEC * 1000);
    };

    const events = ['mousemove', 'keydown', 'mousedown', 'touchstart', 'scroll'];
    events.forEach(evt => window.addEventListener(evt, resetTimer, { passive: true }));
    resetTimer();

    return () => {
      clearTimeout(idleTimer);
      events.forEach(evt => window.removeEventListener(evt, resetTimer));
    };
  }, [user]);

  const instantLogin = useCallback((role: UserRole = 'Analyst') => {
    const dummyUser = DEMO_USERS[role];
    setUser(dummyUser);
    localStorage.setItem('varion_user', JSON.stringify(dummyUser));
    setFailedAttempts(0);
    setPendingEmail(null);
  }, []);

  const login = (email: string, password: string, rememberMe: boolean) => {
    if (lockoutRemaining > 0) {
      return { success: false, error: `Account is temporarily locked. Try again in ${lockoutRemaining} seconds.` };
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      return { success: false, error: 'Email and password are required.' };
    }

    // Dummy bypass accounts - NO TWO-STEP VERIFICATION NEEDED
    const isDummyAccount = 
      cleanEmail === 'demo@varion.security' || 
      cleanEmail === 'demo' || 
      cleanEmail === 'atharva@varion.security' || 
      cleanEmail === 'guest@varion.security' ||
      cleanPassword === 'demo' ||
      cleanPassword === 'demo123';

    if (isDummyAccount) {
      const dummyUser: User = {
        id: 'u-demo',
        name: cleanEmail.includes('atharva') ? 'Atharva Purohit' : 'Demo Security Analyst',
        email: cleanEmail.includes('@') ? cleanEmail : 'demo@varion.security',
        role: cleanEmail.includes('admin') ? 'Admin' : 'Analyst',
        avatar: 'AP'
      };
      setUser(dummyUser);
      localStorage.setItem('varion_user', JSON.stringify(dummyUser));
      setFailedAttempts(0);
      setPendingEmail(null);
      return { success: true, requires2FA: false };
    }

    // Check credentials (accepts standard demo credentials or matching any of the 3 roles)
    const validEmails = ['analyst@varion.security', 'lead@varion.security', 'admin@varion.security', 'atharva@varion.security'];
    const isGenericValid = validEmails.includes(cleanEmail) || cleanEmail.includes('@');
    
    // For demo: password "password123" or any password > 3 chars passes
    if (!isGenericValid || cleanPassword.length < 3) {
      const newAttempts = failedAttempts + 1;
      setFailedAttempts(newAttempts);
      if (newAttempts >= LOCKOUT_THRESHOLD) {
        setLockoutRemaining(LOCKOUT_DURATION_SEC);
        return { success: false, error: `Too many failed attempts. Account locked for ${LOCKOUT_DURATION_SEC} seconds.` };
      }
      return { success: false, error: 'Invalid email or password.' };
    }

    // Success -> proceed to 2FA step for regular accounts
    setPendingEmail(email);
    setFailedAttempts(0);
    return { success: true, requires2FA: true };
  };

  const verify2FA = (code: string) => {
    if (!code || code.length !== 6) return false;

    // Detect role based on pending email or fallback to Analyst
    let assignedRole: UserRole = 'Analyst';
    if (pendingEmail?.toLowerCase().includes('admin')) {
      assignedRole = 'Admin';
    } else if (pendingEmail?.toLowerCase().includes('lead')) {
      assignedRole = 'Team Lead';
    }

    const newUser: User = {
      id: `u-${Date.now()}`,
      name: pendingEmail?.split('@')[0].replace('.', ' ').toUpperCase() || 'Atharva Purohit',
      email: pendingEmail || 'analyst@varion.security',
      role: assignedRole,
      avatar: (pendingEmail?.[0] || 'A').toUpperCase() + (pendingEmail?.[1] || 'P').toUpperCase()
    };

    setUser(newUser);
    localStorage.setItem('varion_user', JSON.stringify(newUser));
    setPendingEmail(null);
    return true;
  };

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('varion_user');
    setIsIdleExpired(false);
  }, []);

  const switchRole = useCallback((role: UserRole) => {
    const updated = DEMO_USERS[role];
    setUser(updated);
    localStorage.setItem('varion_user', JSON.stringify(updated));
  }, []);

  const acknowledgeIdleExpired = useCallback(() => {
    setIsIdleExpired(false);
    logout();
  }, [logout]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        theme,
        toggleTheme,
        failedAttempts,
        isLockedOut: lockoutRemaining > 0,
        lockoutRemaining,
        pendingEmail,
        login,
        verify2FA,
        instantLogin,
        logout,
        switchRole,
        isIdleExpired,
        acknowledgeIdleExpired
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

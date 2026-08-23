import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { storageService } from '../services/storageService';
import { cloudDatabaseService } from '../services/cloudDatabaseService';
import { soundService } from '../services/soundService';

interface AuthContextType {
  currentUser: User | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  sessionToken: string | null;
  login: (identifier: string, pass: string) => { success: boolean; user?: User; error?: string };
  register: (params: {
    fullName: string;
    username: string;
    mobileNumber: string;
    password: string;
    role: UserRole;
    preferredName?: string;
  }) => { success: boolean; user?: User; error?: string };
  logout: () => void;
  checkUsernameAvailable: (username: string) => { available: boolean; error?: string };
  generateResetOTP: (identifier: string) => { success: boolean; maskedTarget?: string; error?: string; message?: string };
  verifyResetOTP: (identifier: string, otp: string) => { success: boolean; error?: string };
  resetPassword: (identifier: string, otp: string, newPass: string) => { success: boolean; error?: string };
  updateProfile: (updates: Partial<User>) => { success: boolean; user?: User; error?: string };
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Restore initial user state synchronously from local cache
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const persistent = cloudDatabaseService.getPersistentSession();
    const savedId = persistent?.userId || storageService.getCurrentUserId();
    const token = persistent?.sessionToken || storageService.getSessionToken();
    if (!savedId || !token) return null;
    const users = storageService.getUsers();
    return users.find((u) => u.id === savedId) || null;
  });

  const [sessionToken, setSessionToken] = useState<string | null>(() => {
    const persistent = cloudDatabaseService.getPersistentSession();
    return persistent?.sessionToken || storageService.getSessionToken();
  });

  // Asynchronously verify & hydrate session from Cloud Database on boot & network reconnect
  useEffect(() => {
    const hydrateCloudSession = async () => {
      const persistent = cloudDatabaseService.getPersistentSession();
      const savedId = persistent?.userId || storageService.getCurrentUserId();
      if (!savedId) return;

      // 1. Pull latest cloud user data
      const cloudUser = await cloudDatabaseService.findUser(savedId);
      if (cloudUser) {
        setCurrentUser(cloudUser);
        if (persistent?.sessionToken) {
          setSessionToken(persistent.sessionToken);
        }
      }
    };

    hydrateCloudSession();

    // Re-verify session on network reconnect
    const handleOnline = () => {
      hydrateCloudSession();
    };

    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, []);

  const isAuthenticated = currentUser !== null && sessionToken !== null;
  const role: UserRole | null = currentUser?.role || null;

  const login = (identifier: string, pass: string): { success: boolean; user?: User; error?: string } => {
    const result = storageService.verifyCredentials(identifier, pass);
    if (result.success && result.user) {
      const token = storageService.getSessionToken() || `tok_${result.user.id}_${Date.now()}`;
      setCurrentUser(result.user);
      setSessionToken(token);
      // Save permanent multi-device session
      cloudDatabaseService.setPersistentSession(result.user, token);
      soundService.playSuccess(true);
      return { success: true, user: result.user };
    }
    return { success: false, error: result.error || 'Authentication failed.' };
  };

  const register = (params: {
    fullName: string;
    username: string;
    mobileNumber: string;
    password: string;
    role: UserRole;
    preferredName?: string;
  }): { success: boolean; user?: User; error?: string } => {
    const result = storageService.registerUser(params);
    if (result.success && result.user) {
      // Auto login newly registered account
      storageService.verifyCredentials(result.user.username, params.password);
      const token = storageService.getSessionToken() || `tok_${result.user.id}_${Date.now()}`;
      setCurrentUser(result.user);
      setSessionToken(token);
      // Save permanent multi-device session
      cloudDatabaseService.setPersistentSession(result.user, token);
      soundService.playSuccess(true);
      return { success: true, user: result.user };
    }
    return { success: false, error: result.error || 'Registration failed.' };
  };

  const logout = () => {
    if (currentUser) {
      storageService.logAudit(currentUser.id, currentUser.fullName, currentUser.role, 'USER_LOGOUT', `Logged out from session`);
    }
    setCurrentUser(null);
    setSessionToken(null);
    storageService.clearSession();
    cloudDatabaseService.clearPersistentSession();
    soundService.playTap(true);
  };

  const checkUsernameAvailable = (username: string): { available: boolean; error?: string } => {
    const validation = storageService.validateUsernameFormat(username);
    if (!validation.valid) {
      return { available: false, error: validation.error };
    }
    const taken = storageService.isUsernameTaken(username);
    if (taken) {
      return { available: false, error: `Username @${storageService.normalizeUsername(username)} is already taken.` };
    }
    return { available: true };
  };

  const generateResetOTP = (identifier: string) => {
    return storageService.generatePasswordResetOTP(identifier);
  };

  const verifyResetOTP = (identifier: string, otp: string) => {
    return storageService.verifyPasswordResetOTP(identifier, otp);
  };

  const resetPassword = (identifier: string, otp: string, newPass: string) => {
    const res = storageService.resetPasswordWithOTP(identifier, otp, newPass);
    if (res.success) {
      soundService.playSuccess(true);
    }
    return res;
  };

  const updateProfile = (updates: Partial<User>) => {
    if (!currentUser) return { success: false, error: 'No active session.' };
    const res = storageService.updateUserProfile(currentUser.id, updates);
    if (res.success && res.user) {
      setCurrentUser(res.user);
      soundService.playSuccess(true);
    }
    return res;
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        role,
        isAuthenticated,
        sessionToken,
        login,
        register,
        logout,
        checkUsernameAvailable,
        generateResetOTP,
        verifyResetOTP,
        resetPassword,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

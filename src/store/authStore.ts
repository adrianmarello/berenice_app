import { create } from 'zustand';
import api from '../lib/api';

interface User {
  id: string;
  name: string;
  username: string;
  email: string | null;
  role: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User) => void;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  
  login: (user) => set({ user, isAuthenticated: true }),
  
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      // Ignore error on logout
    } finally {
      set({ user: null, isAuthenticated: false });
      window.location.href = '/login';
    }
  },
  
  checkAuth: async () => {
    try {
      set({ isLoading: true });
      const { data } = await api.get('/auth/me');
      set({ user: data, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },
}));

// Listen to interceptor 401
window.addEventListener('auth:unauthorized', () => {
  useAuthStore.getState().logout();
});

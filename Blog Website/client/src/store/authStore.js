import { create } from 'zustand';
import {jwtDecode} from 'jwt-decode';

const useAuthStore = create((set, get) => ({
  user: null,
  isLoading: true,
  error: null,
  getCurrentUser: () => get().user,
  initializeAuth: async () => {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        set({ isLoading: false });
        return;
      }

      // Check token expiration
      const decoded = jwtDecode(token);
      if (decoded.exp * 1000 < Date.now()) {
        localStorage.removeItem('token');
        set({ user: null, isLoading: false });
        return;
      }

      const response = await fetch('http://localhost:4000/api/auth/current', {
        headers: { 'x-auth-token': token }
      });

      if (!response.ok) throw new Error('Session expired');

      const user = await response.json();
      set({ user, isLoading: false });
      
    } catch (error) {
      localStorage.removeItem('token');
      set({ user: null, isLoading: false, error: error.message });
    }
  },

  login: async (email, password) => {
    try {
      set({ error: null });
      const response = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      
      if (!response.ok) throw new Error(data.message || 'Login failed');

      localStorage.setItem('token', data.token);
      set({ user: data.user });
      return true;
      
    } catch (error) {
      set({ error: error.message });
      return false;
    }
  },

  register: async (username, email, password) => {
    try {
      set({ error: null });
      const response = await fetch('http://localhost:4000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });

      const data = await response.json();
      
      if (!response.ok) throw new Error(data.message || 'Registration failed');

      localStorage.setItem('token', data.token);
      set({ user: data.user });
      return true;
      
    } catch (error) {
      set({ error: error.message });
      return false;
    }
  },

  logout: async () => {
    try {
      await fetch('http://localhost:4000/api/auth/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': localStorage.getItem('token')
        }
      });
    } finally {
      localStorage.removeItem('token');
      set({ user: null });
    }
  }
}));

export default useAuthStore;
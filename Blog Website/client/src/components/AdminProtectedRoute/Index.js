// components/AdminProtectedRoute.jsx
'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import useAuthStore from '@/store/authStore';
import LoadingSpinner from '../LoadingSpinner/Index';

export default function AdminProtectedRoute({ children }) {
  const router = useRouter();
  const { user, isLoading, initializeAuth } = useAuthStore();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'admin')) {
      router.push('/Unauthorized');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <LoadingSpinner/>
    );
  }

  if (user.role !== 'admin') return null;

  return children;
}
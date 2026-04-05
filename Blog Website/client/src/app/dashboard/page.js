'use client';
import ProtectedRoute from '@/components/ProtectedRoute/ProtectedRoute';
import useAuthStore from '@/store/authStore';

export default function DashboardPage() {
  const { user, logout } = useAuthStore();

  return (
    <ProtectedRoute>
      <div className="min-h-screen p-8">
        <h1 className="text-3xl font-bold">Welcome, {user?.username}</h1>
        <button
          onClick={logout}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </ProtectedRoute>
  );
}
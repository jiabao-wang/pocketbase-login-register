
'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { AuthForm } from '@/components/AuthForm';
import { TodoList } from '@/components/TodoList';

export default function Home() {
  const { user, isLoading, logout } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-center">
            PocketBase + Next.js Demo
          </h1>
          <p className="text-gray-600 text-center">
            Please login or register to continue
          </p>
        </div>
        <AuthForm mode={authMode} />
        <div className="mt-6">
          <button
            onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
            className="text-blue-600 hover:text-blue-800"
          >
            {authMode === 'login'
              ? "Don't have an account? Register"
              : 'Already have an account? Login'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">PocketBase + Next.js Demo</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">Hello, {user.email}</span>
            <button
              onClick={logout}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="flex-1 p-6">
        <TodoList />
      </main>
    </div>
  );
}

'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import MemorialForm from '@/components/memorials/memorial-form';
import { Loader2 } from 'lucide-react';

export default function NewMemorialPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user || user.isAnonymous) {
        // Redirect anonymous or logged-out users to login
        router.push('/login?redirect=/memorials/new');
      }
    }
  }, [user, loading, router]);

  if (loading || !user || user.isAnonymous) {
    return (
      <div className="flex h-[calc(100vh-8rem)] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 md:px-6 py-12">
      <div className="space-y-4 text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">Create a New Memorial</h1>
        <p className="text-muted-foreground text-lg">
          Fill in the details below to create a lasting tribute.
        </p>
      </div>
      <MemorialForm />
    </div>
  );
}

'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Memorial } from '@/lib/types';
import MemorialCard from '@/components/memorials/memorial-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Loader2, Plus } from 'lucide-react';

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [memorials, setMemorials] = useState<Memorial[]>([]);
  const [isLoadingMemorials, setIsLoadingMemorials] = useState(true);

  useEffect(() => {
    if (!loading && (!user || user.isAnonymous)) {
      router.push('/login?redirect=/profile');
    }
  }, [user, loading, router]);

  useEffect(() => {
    const fetchMemorials = async () => {
      if (user && !user.isAnonymous) {
        setIsLoadingMemorials(true);
        try {
          const q = query(collection(db, 'memorials'), where('creatorId', '==', user.uid));
          const querySnapshot = await getDocs(q);
          const userMemorials = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Memorial));
          setMemorials(userMemorials);
        } catch (error) {
          console.error("Error fetching memorials: ", error);
        } finally {
          setIsLoadingMemorials(false);
        }
      }
    };

    fetchMemorials();
  }, [user]);

  if (loading || !user || user.isAnonymous) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'AE';
    return name.split(' ').map(n => n[0]).join('');
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-12 p-6 bg-card rounded-lg border">
        <Avatar className="h-24 w-24 border-2 border-primary">
          <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
          <AvatarFallback className="text-3xl">{getInitials(user.displayName)}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold font-headline">{user.displayName || 'User Profile'}</h1>
          <p className="text-muted-foreground">{user.email}</p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold font-headline">My Memorials</h2>
        <Button asChild>
          <Link href="/memorials/new">
            <Plus className="mr-2 h-4 w-4" />
            Create New
          </Link>
        </Button>
      </div>

      {isLoadingMemorials ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {[...Array(4)].map((_, i) => (
             <div key={i} className="bg-card rounded-lg border p-4">
                <div className="aspect-[4/5] bg-muted animate-pulse rounded-md"></div>
                <div className="mt-4 h-5 w-3/4 bg-muted animate-pulse rounded"></div>
                <div className="mt-2 h-4 w-1/2 bg-muted animate-pulse rounded"></div>
             </div>
          ))}
        </div>
      ) : memorials.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {memorials.map((memorial) => (
            <MemorialCard
              key={memorial.id}
              id={memorial.id}
              name={memorial.name}
              birthDate={memorial.birthDate.toDate().toISOString()}
              deathDate={memorial.deathDate.toDate().toISOString()}
              imageUrl={memorial.photos[0] || 'https://picsum.photos/seed/placeholder/400/500'}
              imageHint="person portrait"
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <h3 className="text-xl font-semibold">No memorials created yet</h3>
          <p className="text-muted-foreground mt-2">Start by creating a tribute for a loved one.</p>
          <Button asChild className="mt-4">
            <Link href="/memorials/new">Create a Memorial</Link>
          </Button>
        </div>
      )}
    </div>
  );
}

import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import MemorialCard from '@/components/memorials/memorial-card';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  // For demonstration, we'll use placeholder images as memorials.
  const memorials = PlaceHolderImages.filter(p => p.id.startsWith('memorial-'));

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-accent/50">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl text-foreground">
              Eternal Echoes
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              Craft beautiful, lasting digital memorials for your loved ones. Share memories, stories, and celebrate a life lived.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/memorials/new">
                  Create a Memorial
                  <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#recent-tributes">Explore Tributes</Link>
              </Button>
            </div>
          </div>
        </div>
        {heroImage && (
           <div className="absolute inset-0 -z-10">
            <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover opacity-10"
                data-ai-hint={heroImage.imageHint}
                priority
              />
           </div>
        )}
      </section>

      {/* Recent Tributes Section */}
      <section id="recent-tributes" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">Recent Tributes</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground md:text-lg">
              Discover the stories and legacies of those remembered by our community.
            </p>
          </div>
          {memorials.length > 0 ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {memorials.map((memorial, index) => (
                <MemorialCard
                  key={memorial.id}
                  id={memorial.id}
                  name={`Person ${index + 1}`}
                  birthDate="1950-01-01"
                  deathDate="2024-01-01"
                  imageUrl={memorial.imageUrl}
                  imageHint={memorial.imageHint}
                />
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-16">
              <p>No public memorials have been created yet.</p>
              <Button asChild className="mt-4">
                <Link href="/memorials/new">Be the first to create one</Link>
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

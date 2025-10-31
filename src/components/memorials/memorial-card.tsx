import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '../ui/button';

interface MemorialCardProps {
  id: string;
  name: string;
  birthDate: string;
  deathDate: string;
  imageUrl: string;
  imageHint: string;
}

export default function MemorialCard({ id, name, birthDate, deathDate, imageUrl, imageHint }: MemorialCardProps) {
  const formattedBirthDate = format(new Date(birthDate), 'yyyy');
  const formattedDeathDate = format(new Date(deathDate), 'yyyy');

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <Link href={`/memorials/${id}`} className="block">
        <div className="aspect-[4/5] relative">
          <Image
            src={imageUrl}
            alt={`A photo of ${name}`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            data-ai-hint={imageHint}
          />
        </div>
        <CardContent className="p-4">
          <h3 className="font-headline text-lg font-semibold truncate">{name}</h3>
          <p className="text-sm text-muted-foreground">
            {formattedBirthDate} - {formattedDeathDate}
          </p>
          <Button variant="link" className="p-0 h-auto mt-2 text-primary">
            View Tribute
          </Button>
        </CardContent>
      </Link>
    </Card>
  );
}

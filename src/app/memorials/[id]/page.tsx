'use client';

import { useParams } from 'next/navigation';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Flame,
  Heart,
  Users,
  Instagram,
  Facebook,
  Twitter,
  Play,
  Share2,
  Gift,
  Send,
  MessageSquare,
} from 'lucide-react';

const demoMemorials = [
  {
    id: '1',
    name: 'Malik Johnson',
    relation: 'Best friend',
    cover:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=300&fit=crop',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    owner: 'You',
    tags: ['friend', 'college', 'basketball'],
    private: false,
    candles: 47,
    hearts: 128,
    visits: 892,
    dateCreated: '2024-01-15',
    bio: "Malik was the life of every party and had the biggest heart. He could make anyone laugh and always had your back. He was a star on the basketball court and an even bigger star in our lives. We'll miss his infectious energy and a smile that could light up any room.",
    photos: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=400&fit=crop',
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&h=400&fit=crop',
      'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=300&h=400&fit=crop',
      'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=300&h=400&fit=crop',
    ],
    voiceNote: 'recorded-message.wav',
    socialLinks: {
      instagram: '#',
      facebook: '#',
      twitter: '#',
    },
  },
  {
    id: '2',
    name: 'Nana Rosa',
    relation: 'Grandmother',
    cover:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=300&fit=crop',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
    owner: 'You',
    tags: ['family', 'cooking', 'wisdom'],
    private: false,
    candles: 89,
    hearts: 234,
    visits: 1247,
    dateCreated: '2023-11-20',
    bio: 'Nana Rosa was the heart of our family. Her kitchen was a place of warmth, delicious smells, and endless wisdom. She taught us the importance of family, kindness, and a perfectly seasoned sauce. Her stories and recipes will be passed down for generations.',
    photos: [
       'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=400&fit=crop',
       'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=400&fit=crop',
       'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=400&fit=crop'
    ],
    voiceNote: 'recorded-message.wav',
    socialLinks: {},
  },
];

const demoActivity = [
    { id: "a1", name: "Shawnell", avatar: "https://i.pravatar.cc/40?img=1", action: "shared a memory on Malik's page.", time: "2h ago" },
    { id: "a2", name: "Jasmine", avatar: "https://i.pravatar.cc/40?img=2", action: "lit a candle for Nana Rosa.", time: "5h ago" },
    { id: "a3", name: "Marcus", avatar: "https://i.pravatar.cc/40?img=3", action: "reacted ❤️ to Malik's memorial.", time: "1d ago" },
    { id: "a4", name: "Destiny", avatar: "https://i.pravatar.cc/40?img=4", action: "added photos to Nana Rosa's gallery.", time: "2d ago" }
  ];

export default function MemorialPage() {
  const params = useParams();
  const id = params.id;
  
  const memorial = demoMemorials.find((m) => m.id === id);

  if (!memorial) {
    return <div className="text-center py-24">Memorial not found.</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-blue-900 to-indigo-900 text-white">
      {/* Cover */}
      <div className="h-64 md:h-96 relative">
        <img
          src={memorial.cover}
          alt={`Cover for ${memorial.name}'s memorial`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 text-white">
          <div className="max-w-7xl mx-auto flex items-end gap-4">
             <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-gray-800">
                <AvatarImage src={memorial.avatar} />
                <AvatarFallback>{memorial.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl md:text-5xl font-bold">{memorial.name}</h1>
              <p className="text-lg md:text-xl text-gray-300">{memorial.relation}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
          {/* Left Column (Sticky) */}
          <div className="lg:col-span-1 lg:sticky top-24 self-start space-y-6">
              
            {/* Stats Card */}
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 grid grid-cols-3 divide-x divide-white/20 text-center">
                    <div className="flex flex-col items-center">
                        <Flame className="h-6 w-6 text-orange-400 mb-1"/>
                        <span className="font-bold text-lg">{memorial.candles}</span>
                        <span className="text-xs text-gray-400">Candles</span>
                    </div>
                     <div className="flex flex-col items-center">
                        <Heart className="h-6 w-6 text-red-400 mb-1"/>
                        <span className="font-bold text-lg">{memorial.hearts}</span>
                        <span className="text-xs text-gray-400">Hearts</span>
                    </div>
                     <div className="flex flex-col items-center">
                        <Users className="h-6 w-6 text-blue-400 mb-1"/>
                        <span className="font-bold text-lg">{memorial.visits}</span>
                        <span className="text-xs text-gray-400">Visits</span>
                    </div>
                </CardContent>
            </Card>

            {/* Actions Card */}
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 space-y-3">
                    <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Share a Memory
                    </Button>
                    <Button variant="outline" className="w-full border-purple-500 text-purple-400 hover:bg-purple-500/20">
                        <Flame className="mr-2 h-4 w-4" />
                        Light a Candle
                    </Button>
                    <div className="flex gap-2">
                        <Button variant="outline" className="w-full border-white/20 text-gray-300 hover:bg-white/10">
                            <Share2 className="mr-2 h-4 w-4" /> Share
                        </Button>
                        <Button variant="outline" className="w-full border-white/20 text-gray-300 hover:bg-white/10">
                            <Gift className="mr-2 h-4 w-4" /> Send Gift
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Socials Card */}
             {Object.keys(memorial.socialLinks).length > 0 && (
                <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="text-white text-lg">Digital Legacy</CardTitle>
                    </CardHeader>
                    <CardContent className="flex gap-4">
                       {memorial.socialLinks?.instagram && <Button size="icon" variant="ghost" asChild><a href={memorial.socialLinks.instagram}><Instagram /></a></Button>}
                       {memorial.socialLinks?.facebook && <Button size="icon" variant="ghost" asChild><a href={memorial.socialLinks.facebook}><Facebook /></a></Button>}
                       {memorial.socialLinks?.twitter && <Button size="icon" variant="ghost" asChild><a href={memorial.socialLinks.twitter}><Twitter /></a></Button>}
                    </CardContent>
                </Card>
            )}
          </div>
          
          {/* Right Column */}
          <div className="lg:col-span-2 space-y-8">

            {/* Bio Card */}
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-white text-xl">Life Story</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-invert prose-p:text-gray-300">
                    <p>{memorial.bio}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                        {memorial.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-500/30 text-xs">
                            {tag}
                            </Badge>
                        ))}
                    </div>
                </CardContent>
            </Card>

             {/* Voice Memorial Card */}
             {memorial.voiceNote && (
                <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="text-white text-xl">Voice Memorial</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-4 p-3 rounded-lg bg-white/10">
                             <Button size="icon" className="bg-purple-500 hover:bg-purple-600 rounded-full">
                                <Play className="h-5 w-5" />
                             </Button>
                             <div className="w-full h-1 bg-gray-600 rounded-full">
                                <div className="w-1/3 h-1 bg-purple-400 rounded-full"></div>
                             </div>
                             <span className="text-xs text-gray-400">0:42</span>
                        </div>
                    </CardContent>
                </Card>
             )}


            {/* Photo Gallery Card */}
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-white text-xl">Photo Gallery</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {memorial.photos.map((photo, index) => (
                           <img 
                            key={index}
                            src={photo} 
                            alt={`Gallery photo ${index+1} for ${memorial.name}`}
                            className="rounded-lg aspect-square object-cover w-full h-full cursor-pointer hover:scale-105 transition-transform duration-200"
                           />
                        ))}
                    </div>
                </CardContent>
            </Card>
            
            {/* Memories/Comments Card */}
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-white text-xl">Memories & Tributes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {demoActivity.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-4">
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={activity.avatar} />
                                <AvatarFallback>{activity.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 bg-white/5 p-4 rounded-lg">
                                <div className="flex justify-between items-center">
                                    <span className="font-medium text-white">{activity.name}</span>
                                    <span className="text-xs text-gray-400">{activity.time}</span>
                                </div>
                                <p className="text-gray-300 mt-1">{activity.action}</p>
                            </div>
                        </div>
                    ))}
                </CardContent>
                <div className="p-4 border-t border-white/20 mt-4">
                     <div className="flex items-center gap-3">
                         <Avatar className="h-10 w-10">
                            <AvatarImage src="https://i.pravatar.cc/40" />
                            <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                        <div className="relative flex-1">
                            <input
                                placeholder="Share your memory..."
                                className="w-full bg-white/10 border-white/20 text-white placeholder-gray-400 rounded-full py-2 px-4 pr-12 focus:outline-none focus:ring-2 focus:ring-purple-400"
                            />
                            <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-purple-500 hover:bg-purple-600">
                                <Send className="h-4 w-4"/>
                            </Button>
                        </div>
                     </div>
                </div>
            </Card>

          </div>

        </div>
      </main>
    </div>
  );
}

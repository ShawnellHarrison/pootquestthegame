'use client';

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from 'next/link';
import { 
  Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Bell, Calendar, Clock, Flame, Globe, Heart, Lock, Menu, MessageSquare,
  Moon, Music2, Plus, QrCode, Search, Settings, Share2, Sparkles, Sun,
  Users, Video, Wand2, Camera, Mic, Instagram, Facebook, Twitter,
  Upload, Play, Pause, Volume2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// Types
type Theme = "light" | "dark";
type ViewMode = "dashboard" | "create" | "memorial";

type Memorial = {
  id: string;
  name: string;
  relation: string;
  cover: string;
  avatar: string;
  owner: string;
  tags: string[];
  private: boolean;
  candles: number;
  hearts: number;
  visits: number;
  dateCreated: string;
  bio?: string;
  photos?: string[];
  voiceNote?: string;
  socialLinks?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
};

// Custom hook for theme
function useTheme(): [Theme, (t: Theme) => void] {
  const [theme, setTheme] = useState<Theme>("dark");
  
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  
  return [theme, setTheme];
}

// Demo data
const demoMemorials: Memorial[] = [
  {
    id: "1",
    name: "Malik Johnson",
    relation: "Best friend",
    cover: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=300&fit=crop",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    owner: "You",
    tags: ["friend", "college", "basketball"],
    private: false,
    candles: 47,
    hearts: 128,
    visits: 892,
    dateCreated: "2024-01-15",
    bio: "Malik was the life of every party and had the biggest heart. He could make anyone laugh and always had your back."
  },
  {
    id: "2", 
    name: "Nana Rosa",
    relation: "Grandmother",
    cover: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=300&fit=crop",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
    owner: "You",
    tags: ["family", "cooking", "wisdom"],
    private: false,
    candles: 89,
    hearts: 234,
    visits: 1247,
    dateCreated: "2023-11-20"
  }
];

const demoActivity = [
  { id: "a1", name: "Shawnell", avatar: "https://i.pravatar.cc/40?img=1", action: "shared a memory on Malik's page.", time: "2h ago" },
  { id: "a2", name: "Jasmine", avatar: "https://i.pravatar.cc/40?img=2", action: "lit a candle for Nana Rosa.", time: "5h ago" },
  { id: "a3", name: "Marcus", avatar: "https://i.pravatar.cc/40?img=3", action: "reacted ❤️ to Malik's memorial.", time: "1d ago" },
  { id: "a4", name: "Destiny", avatar: "https://i.pravatar.cc/40?img=4", action: "added photos to Nana Rosa's gallery.", time: "2d ago" }
];

export default function YouthMemorialPlatform() {
  const [theme, setTheme] = useTheme();
  const [viewMode, setViewMode] = useState<ViewMode>("dashboard");
  const [query, setQuery] = useState("");
  const [memorials, setMemorials] = useState(demoMemorials);
  
  // Memorial creation state
  const [newMemorial, setNewMemorial] = useState({
    name: "",
    relation: "",
    bio: "",
    birthDate: "",
    passedDate: "",
    mainPhoto: "",
    photos: [] as string[],
    voiceNote: "",
    socialLinks: {
      instagram: "",
      facebook: "",
      twitter: ""
    },
    tags: [] as string[],
    private: false
  });

  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const filtered = useMemo(
    () =>
      memorials.filter((m) =>
        `${m.name} ${m.relation} ${m.tags.join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase())
      ),
    [memorials, query]
  );

  // Recording functionality
  const startRecording = () => {
    setIsRecording(true);
    // Simulate recording timer
    const timer = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
    
    setTimeout(() => {
      setIsRecording(false);
      setRecordingTime(0);
      clearInterval(timer);
      setNewMemorial(prev => ({ ...prev, voiceNote: "recorded-message.wav" }));
    }, 5000); // Auto-stop after 5 seconds for demo
  };

  const createMemorial = () => {
    if (!newMemorial.name || !newMemorial.bio) {
      alert("Please fill in the name and bio to create a memorial");
      return;
    }

    const memorial: Memorial = {
      id: Date.now().toString(),
      name: newMemorial.name,
      relation: newMemorial.relation,
      cover: newMemorial.mainPhoto || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=300&fit=crop",
      avatar: newMemorial.mainPhoto || "https://i.pravatar.cc/100",
      owner: "You",
      tags: newMemorial.tags,
      private: newMemorial.private,
      candles: 0,
      hearts: 0,
      visits: 0,
      dateCreated: new Date().toISOString().split('T')[0],
      bio: newMemorial.bio,
      photos: newMemorial.photos,
      voiceNote: newMemorial.voiceNote,
      socialLinks: newMemorial.socialLinks
    };

    setMemorials(prev => [memorial, ...prev]);
    setViewMode("dashboard");
    
    // Reset form
    setNewMemorial({
      name: "",
      relation: "",
      bio: "",
      birthDate: "",
      passedDate: "",
      mainPhoto: "",
      photos: [],
      voiceNote: "",
      socialLinks: { instagram: "", facebook: "", twitter: "" },
      tags: [],
      private: false
    });
  };

  if (viewMode === "create") {
    return <CreateMemorialView 
      newMemorial={newMemorial}
      setNewMemorial={setNewMemorial}
      isRecording={isRecording}
      recordingTime={recordingTime}
      startRecording={startRecording}
      createMemorial={createMemorial}
      setViewMode={setViewMode}
      theme={theme}
      setTheme={setTheme}
    />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-blue-900 to-indigo-900 text-white">
      <TopNav theme={theme} setTheme={setTheme} query={query} setQuery={setQuery} setViewMode={setViewMode} />
      
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
        <Hero setViewMode={setViewMode} />
        
        <section className="mt-8">
          <StoriesRail />
        </section>

        <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <QuickActions setViewMode={setViewMode} />
          <StatsStrip memorials={memorials} />
          <PlaylistCard />
        </section>

        <section className="mt-10 flex items-center justify-between">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Your Memorials
          </h2>
          <div className="text-sm text-gray-400">{filtered.length} showing</div>
        </section>

        <section className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m) => (
            <MemorialCard key={m.id} memorial={m} />
          ))}
        </section>

        <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <ActivityFeed />
          <TimeCapsule />
          <EventsCard />
        </section>

        <section className="mt-12">
          <CommunitySection />
        </section>
      </main>

      <Footer />
    </div>
  );
}

function TopNav({ theme, setTheme, query, setQuery, setViewMode }) {
  return (
    <nav className="sticky top-0 z-50 bg-black/20 backdrop-blur-lg border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Where My People At
            </h1>
            <Badge variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-500/30">
              Beta
            </Badge>
          </div>

          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search memorials..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder-gray-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button
              onClick={() => setViewMode("create")}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Memorial
            </Button>
            
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="https://i.pravatar.cc/32" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-gray-900 border-gray-700">
                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800">
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Hero({ setViewMode }) {
  return (
    <div className="text-center py-12">
      <div className="flex justify-center mb-6">
        <div className="relative">
          <div className="w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
            <Sparkles className="h-12 w-12 text-white" />
          </div>
          <div className="absolute -inset-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur opacity-20"></div>
        </div>
      </div>
      
      <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent mb-6">
        Keep Their Spirit Alive
      </h1>
      
      <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
        Create beautiful digital memorials, share memories, and connect with others who care. 
        Your people's legacy lives on here. ✨
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Button 
          size="lg"
          onClick={() => setViewMode("create")}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-lg px-8 py-3"
        >
          <Wand2 className="mr-2 h-5 w-5" />
          Create Memorial
        </Button>
        
        <Button variant="outline" size="lg" className="border-purple-500 text-purple-400 hover:bg-purple-500/20">
          <Users className="mr-2 h-5 w-5" />
          Explore Community
        </Button>
      </div>
    </div>
  );
}

function StoriesRail() {
  const stories = [
    { id: 1, name: "Malik", avatar: "https://i.pravatar.cc/50?img=1", hasNew: true },
    { id: 2, name: "Nana", avatar: "https://i.pravatar.cc/50?img=2", hasNew: false },
    { id: 3, name: "Mom", avatar: "https://i.pravatar.cc/50?img=3", hasNew: true },
    { id: 4, name: "Dad", avatar: "https://i.pravatar.cc/50?img=4", hasNew: false },
  ];

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {stories.map((story) => (
        <div key={story.id} className="flex flex-col items-center gap-2 min-w-fit cursor-pointer group">
          <div className={`relative ${story.hasNew ? 'p-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full' : ''}`}>
            <Avatar className="h-16 w-16 border-2 border-gray-700 group-hover:border-purple-400 transition-colors">
              <AvatarImage src={story.avatar} />
              <AvatarFallback>{story.name[0]}</AvatarFallback>
            </Avatar>
            {story.hasNew && (
              <div className="absolute top-0 right-0 w-4 h-4 bg-purple-500 rounded-full border-2 border-gray-900"></div>
            )}
          </div>
          <span className="text-xs text-gray-300 group-hover:text-white transition-colors">{story.name}</span>
        </div>
      ))}
    </div>
  );
}

function QuickActions({ setViewMode }) {
  const actions = [
    { icon: <Plus className="h-6 w-6" />, label: "Create Memorial", action: () => setViewMode("create") },
    { icon: <Camera className="h-6 w-6" />, label: "Share Memory", action: () => {} },
    { icon: <Heart className="h-6 w-6" />, label: "Light Candle", action: () => {} },
    { icon: <MessageSquare className="h-6 w-6" />, label: "Leave Message", action: () => {} },
  ];

  return (
    <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white text-lg">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3">
        {actions.map((action, i) => (
          <Button
            key={i}
            variant="ghost"
            className="flex-col h-auto py-4 text-white hover:bg-white/20"
            onClick={action.action}
          >
            <div className="text-purple-400 mb-2">{action.icon}</div>
            <span className="text-sm">{action.label}</span>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}

function StatsStrip({ memorials }) {
  const totalCandles = memorials.reduce((sum, m) => sum + m.candles, 0);
  const totalHearts = memorials.reduce((sum, m) => sum + m.hearts, 0);
  const totalVisits = memorials.reduce((sum, m) => sum + m.visits, 0);

  return (
    <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white text-lg">Impact</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-300 flex items-center gap-2">
            <Flame className="h-4 w-4 text-orange-400" /> Candles Lit
          </span>
          <span className="text-white font-semibold">{totalCandles}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-300 flex items-center gap-2">
            <Heart className="h-4 w-4 text-red-400" /> Hearts
          </span>
          <span className="text-white font-semibold">{totalHearts}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-300 flex items-center gap-2">
            <Users className="h-4 w-4 text-blue-400" /> Visits
          </span>
          <span className="text-white font-semibold">{totalVisits}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function PlaylistCard() {
  return (
    <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500/30 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white text-lg flex items-center gap-2">
          <Music2 className="h-5 w-5" />
          Memory Playlist
        </CardTitle>
        <CardDescription className="text-gray-300">
          Songs that remind you of them
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-white/10">
            <div className="w-10 h-10 bg-purple-500 rounded flex items-center justify-center">
              <Play className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-white text-sm font-medium">Their Song</div>
              <div className="text-gray-400 text-xs">Artist Name</div>
            </div>
            <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white">
              <Volume2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MemorialCard({ memorial }) {
  return (
    <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all duration-200 group cursor-pointer">
      <Link href={`/memorials/${memorial.id}`}>
        <div className="relative">
          <div className="h-48 bg-gradient-to-r from-purple-600 to-pink-600 rounded-t-lg overflow-hidden">
            <img 
              src={memorial.cover} 
              alt={memorial.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          </div>
          <Avatar className="absolute -bottom-8 left-4 h-16 w-16 border-4 border-gray-900">
            <AvatarImage src={memorial.avatar} />
            <AvatarFallback>{memorial.name[0]}</AvatarFallback>
          </Avatar>
        </div>
        
        <CardContent className="pt-10 pb-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-white font-semibold text-lg">{memorial.name}</h3>
              <p className="text-gray-400 text-sm">{memorial.relation}</p>
            </div>
            {memorial.private && (
              <Lock className="h-4 w-4 text-gray-400" />
            )}
          </div>
          
          {memorial.bio && (
            <p className="text-gray-300 text-sm mb-3 line-clamp-2">{memorial.bio}</p>
          )}
          
          <div className="flex gap-2 mb-3">
            {memorial.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-500/30 text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
        
        <CardFooter className="pt-0">
          <div className="flex items-center justify-between w-full text-sm text-gray-400">
            <span className="flex items-center gap-1">
              <Flame className="h-4 w-4 text-orange-400" />
              {memorial.candles}
            </span>
            <span className="flex items-center gap-1">
              <Heart className="h-4 w-4 text-red-400" />
              {memorial.hearts}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4 text-blue-400" />
              {memorial.visits}
            </span>
          </div>
        </CardFooter>
      </Link>
    </Card>
  );
}

function ActivityFeed() {
  return (
    <Card className="bg-white/10 border-white/20 backdrop-blur-sm lg:col-span-2">
      <CardHeader>
        <CardTitle className="text-white text-lg">Recent Activity</CardTitle>
        <CardDescription className="text-gray-400">
          New memories, candles, and reactions
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {demoActivity.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={activity.avatar} />
              <AvatarFallback>{activity.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="text-sm text-white">
                <span className="font-medium">{activity.name}</span>{' '}
                <span className="text-gray-300">{activity.action}</span>
              </div>
              <div className="text-xs text-gray-400 flex items-center gap-2 mt-1">
                <Clock className="h-3 w-3" />
                {activity.time}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function TimeCapsule() {
  const [capsuleDate, setCapsuleDate] = useState("");
  const [capsuleMsg, setCapsuleMsg] = useState("");

  return (
    <Card className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-blue-500/30 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white text-lg flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Time Capsule
        </CardTitle>
        <CardDescription className="text-gray-300">
          Send a message to the future
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input
          type="date"
          value={capsuleDate}
          onChange={(e) => setCapsuleDate(e.target.value)}
          className="bg-white/10 border-white/20 text-white"
        />
        <Textarea
          placeholder="Your message..."
          value={capsuleMsg}
          onChange={(e) => setCapsuleMsg(e.target.value)}
          className="bg-white/10 border-white/20 text-white placeholder-gray-400"
        />
        <Button className="w-full bg-blue-500 hover:bg-blue-600">
          <Sparkles className="mr-2 h-4 w-4" />
          Send to Future
        </Button>
      </CardContent>
    </Card>
  );
}

function EventsCard() {
  const events = [
    { date: "Dec 25", title: "Christmas Memorial", type: "remembrance" },
    { date: "Jan 15", title: "Birthday Celebration", type: "birthday" },
  ];

  return (
    <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white text-lg">Upcoming</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {events.map((event, i) => (
          <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-white/10">
            <div className="text-center">
              <div className="text-purple-400 font-semibold text-sm">{event.date}</div>
            </div>
            <div className="flex-1">
              <div className="text-white text-sm font-medium">{event.title}</div>
              <div className="text-gray-400 text-xs capitalize">{event.type}</div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function CommunitySection() {
  return (
    <Card className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/30 backdrop-blur-sm">
      <CardContent className="text-center py-8">
        <Users className="h-12 w-12 text-purple-400 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-white mb-2">Join Our Community</h3>
        <p className="text-gray-300 mb-6 max-w-md mx-auto">
          Connect with others who understand. Share stories, support each other, and keep memories alive together.
        </p>
        <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
          <Heart className="mr-2 h-4 w-4" />
          Join Community
        </Button>
      </CardContent>
    </Card>
  );
}

function Footer() {
  return (
    <footer className="bg-black/20 backdrop-blur-sm border-t border-white/10 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            Where My People At
          </h3>
          <p className="text-gray-400 text-sm">
            Keeping memories alive, one story at a time. ✨
          </p>
          <div className="flex justify-center gap-6 mt-4 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">About</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
            <a href="#" className="hover:text-white transition-colors">Community</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Memorial Creation View
function CreateMemorialView({ 
  newMemorial, 
  setNewMemorial, 
  isRecording, 
  recordingTime, 
  startRecording,
  createMemorial,
  setViewMode,
  theme,
  setTheme
}) {
  const [dragActive, setDragActive] = useState(false);
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setNewMemorial(prev => ({ ...prev, mainPhoto: e.target.result as string }));
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handlePhotoUpload = (e, isMain = true) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target.result as string;
          if (isMain) {
            setNewMemorial(prev => ({ ...prev, mainPhoto: result }));
          } else {
            setNewMemorial(prev => ({ 
              ...prev, 
              photos: [...prev.photos, result] 
            }));
          }
        };
        reader.readAsDataURL(file);
      }
    });
  };
  
    useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({video: true});
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };

    getCameraPermission();
  }, [toast]);


  const addTag = (tag) => {
    if (tag && !newMemorial.tags.includes(tag)) {
      setNewMemorial(prev => ({ ...prev, tags: [...prev.tags, tag] }));
    }
  };

  const removeTag = (tagToRemove) => {
    setNewMemorial(prev => ({ 
      ...prev, 
      tags: prev.tags.filter(tag => tag !== tagToRemove) 
    }));
  };

  const suggestedTags = ["family", "friend", "mentor", "colleague", "neighbor", "teacher", "coach", "pet"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-blue-900 to-indigo-900 text-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-black/20 backdrop-blur-lg border-b border-white/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                onClick={() => setViewMode("dashboard")}
                className="text-gray-400 hover:text-white"
              >
                ← Back
              </Button>
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Create Memorial
              </h1>
            </div>
            <Button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              variant="ghost"
              size="icon"
              className="text-gray-400 hover:text-white"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-2">Create a Beautiful Memorial</h2>
          <p className="text-gray-300">Honor your loved one with a digital tribute that celebrates their life</p>
        </div>

        <div className="space-y-8">
          {/* Basic Info */}
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Users className="h-5 w-5" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <Input
                    value={newMemorial.name}
                    onChange={(e) => setNewMemorial(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter their full name"
                    className="bg-white/10 border-white/20 text-white placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Relationship to You
                  </label>
                  <Input
                    value={newMemorial.relation}
                    onChange={(e) => setNewMemorial(prev => ({ ...prev, relation: e.target.value }))}
                    placeholder="e.g., Best friend, Grandmother, etc."
                    className="bg-white/10 border-white/20 text-white placeholder-gray-400"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Birth Date
                  </label>
                  <Input
                    type="date"
                    value={newMemorial.birthDate}
                    onChange={(e) => setNewMemorial(prev => ({ ...prev, birthDate: e.target.value }))}
                    className="bg-white/10 border-white/20 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Date of Passing
                  </label>
                  <Input
                    type="date"
                    value={newMemorial.passedDate}
                    onChange={(e) => setNewMemorial(prev => ({ ...prev, passedDate: e.target.value }))}
                    className="bg-white/10 border-white/20 text-white"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Photo */}
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Main Memorial Photo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all relative ${
                  dragActive 
                    ? 'border-purple-400 bg-purple-400/10' 
                    : 'border-gray-600 hover:border-purple-400 hover:bg-purple-400/5'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {newMemorial.mainPhoto ? (
                  <div className="relative">
                    <img 
                      src={newMemorial.mainPhoto} 
                      alt="Memorial" 
                      className="max-h-64 mx-auto rounded-lg"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setNewMemorial(prev => ({ ...prev, mainPhoto: "" }))}
                      className="absolute top-2 right-2 bg-black/50 text-white hover:bg-black/70"
                    >
                      ✕
                    </Button>
                  </div>
                ) : (
                  <>
                    <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-300 mb-2">Click to upload or drag and drop</p>
                    <p className="text-gray-500 text-sm">PNG, JPG up to 10MB</p>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handlePhotoUpload(e, true)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            </CardContent>
          </Card>
          
          {/* Life Story */}
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Life Story & Bio *
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={newMemorial.bio}
                onChange={(e) => setNewMemorial(prev => ({ ...prev, bio: e.target.value }))}
                placeholder="Share their story, what made them special, favorite memories, their impact on others..."
                className="min-h-[150px] bg-white/10 border-white/20 text-white placeholder-gray-400"
                rows={6}
              />
            </CardContent>
          </Card>

          {/* Photo Gallery */}
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Photo Gallery
              </CardTitle>
              <CardDescription className="text-gray-400">
                Add more photos to create a beautiful gallery
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-600 rounded-xl p-6 text-center hover:border-purple-400 hover:bg-purple-400/5 transition-all relative">
                <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-300 mb-1">Upload multiple photos</p>
                <p className="text-gray-500 text-sm">Hold Ctrl/Cmd to select multiple files</p>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handlePhotoUpload(e, false)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
              
              {newMemorial.photos.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  {newMemorial.photos.map((photo, index) => (
                    <div key={index} className="relative group">
                      <img 
                        src={photo} 
                        alt={`Gallery ${index + 1}`} 
                        className="w-full h-24 object-cover rounded-lg"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setNewMemorial(prev => ({
                            ...prev,
                            photos: prev.photos.filter((_, i) => i !== index)
                          }));
                        }}
                        className="absolute top-1 right-1 bg-black/50 text-white hover:bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        ✕
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Voice Memorial */}
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Mic className="h-5 w-5" />
                Voice Memorial
              </CardTitle>
              <CardDescription className="text-gray-400">
                Record a personal message, share a memory, or leave words of comfort
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Button
                  onClick={startRecording}
                  disabled={isRecording}
                  className={cn(
                    isRecording 
                      ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                      : 'bg-purple-500 hover:bg-purple-600'
                  )}
                >
                  <Mic className="h-4 w-4 mr-2" />
                  {isRecording ? `Recording... ${recordingTime}s` : 'Start Recording'}
                </Button>
                
                {newMemorial.voiceNote && (
                  <div className="flex items-center gap-2 text-green-400">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-sm">Voice message recorded</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Social Media Links */}
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Social Media & Digital Legacy
              </CardTitle>
              <CardDescription className="text-gray-400">
                Link their social profiles to preserve their digital memory
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                    <Instagram className="h-5 w-5 text-white" />
                  </div>
                  <Input
                    value={newMemorial.socialLinks.instagram}
                    onChange={(e) => setNewMemorial(prev => ({
                      ...prev,
                      socialLinks: { ...prev.socialLinks, instagram: e.target.value }
                    }))}
                    placeholder="Instagram URL"
                    className="bg-white/10 border-white/20 text-white placeholder-gray-400"
                  />
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <Facebook className="h-5 w-5 text-white" />
                  </div>
                  <Input
                    value={newMemorial.socialLinks.facebook}
                    onChange={(e) => setNewMemorial(prev => ({
                      ...prev,
                      socialLinks: { ...prev.socialLinks, facebook: e.target.value }
                    }))}
                    placeholder="Facebook URL"
                    className="bg-white/10 border-white/20 text-white placeholder-gray-400"
                  />
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center">
                    <Twitter className="h-5 w-5 text-white" />
                  </div>
                  <Input
                    value={newMemorial.socialLinks.twitter}
                    onChange={(e) => setNewMemorial(prev => ({
                      ...prev,
                      socialLinks: { ...prev.socialLinks, twitter: e.target.value }
                    }))}
                    placeholder="Twitter/X URL"
                    className="bg-white/10 border-white/20 text-white placeholder-gray-400"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tags */}
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Tags & Categories
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                {newMemorial.tags.map((tag) => (
                  <Badge 
                    key={tag} 
                    variant="secondary"
                    className="bg-purple-500/20 text-purple-300 border-purple-500/30 cursor-pointer hover:bg-purple-500/30"
                    onClick={() => removeTag(tag)}
                  >
                    {tag} ✕
                  </Badge>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-2">
                {suggestedTags
                  .filter(tag => !newMemorial.tags.includes(tag))
                  .map((tag) => (
                    <Button
                      key={tag}
                      variant="ghost"
                      size="sm"
                      onClick={() => addTag(tag)}
                      className="text-gray-400 hover:text-white hover:bg-white/10 border border-gray-600 hover:border-purple-400"
                    >
                      + {tag}
                    </Button>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Privacy Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Private Memorial</div>
                  <div className="text-gray-400 text-sm">Only you and invited people can view this memorial</div>
                </div>
                <Switch
                  checked={newMemorial.private}
                  onCheckedChange={(checked) => setNewMemorial(prev => ({ ...prev, private: checked }))}
                />
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center pt-8">
            <Button
              variant="outline"
              onClick={() => setViewMode("dashboard")}
              className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              Cancel
            </Button>
            <Button
              onClick={createMemorial}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 px-8"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Create Beautiful Memorial
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

import type { Timestamp } from 'firebase/firestore';

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  isAnonymous: boolean;
}

export interface Memorial {
  id: string;
  creatorId: string;
  name: string;
  birthDate: Timestamp;
  deathDate: Timestamp;
  bio: string;
  tags: string[];
  photos: string[]; // URLs to images in Firebase Storage
  voiceRecordings: string[]; // URLs to audio files
  isPrivate: boolean;
  likes: string[]; // Array of user IDs who liked it
  createdAt: Timestamp;
}

export interface Comment {
  id: string;
  memorialId: string;
  authorId: string;
  authorName: string;
  authorPhotoURL: string | null;
  text: string;
  createdAt: Timestamp;
}

'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { addDoc, collection, serverTimestamp, Timestamp } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { Wand2, Sparkles, Loader2, X, Image as ImageIcon, Mic } from 'lucide-react';
import { format } from 'date-fns';

import { useAuth } from '@/hooks/use-auth';
import { db, storage } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { suggestMemorialTags } from '@/ai/flows/suggest-memorial-tags';
import { generateMeaningfulBio } from '@/ai/flows/generate-meaningful-bio';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '../ui/progress';

const memorialSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  birthDate: z.date({ required_error: 'Birth date is required.' }),
  deathDate: z.date({ required_error: 'Death date is required.' }),
  bio: z.string().min(10, { message: 'Biography must be at least 10 characters.' }),
  tags: z.array(z.string()).min(1, { message: 'At least one tag is required.' }),
  isPrivate: z.boolean().default(false),
});

type UploadedFile = {
  name: string;
  url: string;
  type: 'image' | 'audio';
};

export default function MemorialForm() {
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [tagInput, setTagInput] = useState('');
  
  const [uploads, setUploads] = useState<UploadedFile[]>([]);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});

  const form = useForm<z.infer<typeof memorialSchema>>({
    resolver: zodResolver(memorialSchema),
    defaultValues: {
      name: '',
      bio: '',
      tags: [],
      isPrivate: false,
    },
  });

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim() !== '') {
      e.preventDefault();
      const newTags = [...form.getValues('tags'), tagInput.trim()];
      form.setValue('tags', Array.from(new Set(newTags)));
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    form.setValue('tags', form.getValues('tags').filter(tag => tag !== tagToRemove));
  };
  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);

    files.forEach(file => {
      const fileType = file.type.startsWith('image/') ? 'image' : file.type.startsWith('audio/') ? 'audio' : null;
      if (!fileType) {
        toast({ variant: "destructive", title: "Unsupported file type", description: `File ${file.name} is not a supported image or audio file.` });
        return;
      }

      const storageRef = ref(storage, `memorials/${user!.uid}/${Date.now()}_${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on('state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(prev => ({ ...prev, [file.name]: progress }));
        },
        (error) => {
          console.error("Upload failed:", error);
          toast({ variant: "destructive", title: "Upload failed", description: `Could not upload ${file.name}.` });
        },
        () => {
          getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
            setUploads(prev => [...prev, { name: file.name, url: downloadURL, type: fileType }]);
            setUploadProgress(prev => {
              const newProgress = { ...prev };
              delete newProgress[file.name];
              return newProgress;
            });
          });
        }
      );
    });
  };

  const removeUpload = (urlToRemove: string) => {
    setUploads(uploads.filter(upload => upload.url !== urlToRemove));
  };

  const handleSuggestTags = async () => {
    setIsSuggesting(true);
    const { name, bio, birthDate, deathDate } = form.getValues();
    if (!bio) {
        toast({ variant: "destructive", title: "Bio is required", description: "Please write a short bio before suggesting tags." });
        setIsSuggesting(false);
        return;
    }
    try {
      const result = await suggestMemorialTags({
        name,
        bio,
        dates: `${birthDate?.getFullYear()} - ${deathDate?.getFullYear()}`,
      });
      const currentTags = form.getValues('tags');
      const newTags = [...currentTags, ...result.tags];
      form.setValue('tags', Array.from(new Set(newTags)));
    } catch (error) {
      console.error('Error suggesting tags:', error);
      toast({ variant: 'destructive', title: 'Could not suggest tags.' });
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleGenerateBio = async () => {
    setIsGenerating(true);
    const tags = form.getValues('tags');
    if (tags.length === 0) {
      toast({ variant: 'destructive', title: 'Tags are required', description: "Add some tags before generating a bio." });
      setIsGenerating(false);
      return;
    }
    try {
      const result = await generateMeaningfulBio({ tags });
      form.setValue('bio', result.biography);
    } catch (error) {
      console.error('Error generating bio:', error);
      toast({ variant: 'destructive', title: 'Could not generate bio.' });
    } finally {
      setIsGenerating(false);
    }
  };

  const onSubmit = async (values: z.infer<typeof memorialSchema>) => {
    if (!user) {
      toast({ variant: 'destructive', title: 'You must be logged in.' });
      return;
    }
    setIsSubmitting(true);
    try {
      const docRef = await addDoc(collection(db, 'memorials'), {
        creatorId: user.uid,
        name: values.name,
        birthDate: Timestamp.fromDate(values.birthDate),
        deathDate: Timestamp.fromDate(values.deathDate),
        bio: values.bio,
        tags: values.tags,
        isPrivate: values.isPrivate,
        photos: uploads.filter(u => u.type === 'image').map(u => u.url),
        voiceRecordings: uploads.filter(u => u.type === 'audio').map(u => u.url),
        likes: [],
        createdAt: serverTimestamp(),
      });
      toast({ title: 'Memorial created successfully!' });
      router.push(`/memorials/${docRef.id}`);
    } catch (error) {
      console.error('Error creating memorial:', error);
      toast({ variant: 'destructive', title: 'Failed to create memorial.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardContent className="p-6 md:p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg">Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Jane Amelia Doe" {...field} />
                  </FormControl>
                  <FormDescription>The full name of the person being memorialized.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="birthDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel className="text-lg">Date of Birth</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="deathDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel className="text-lg">Date of Passing</FormLabel>
                     <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="tags"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg">Tags</FormLabel>
                  <div className="flex items-center gap-2">
                    <FormControl>
                      <Input
                        placeholder="Add tags (e.g., Father, Artist, Veteran)"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleTagKeyDown}
                      />
                    </FormControl>
                    <Button type="button" variant="outline" onClick={handleSuggestTags} disabled={isSuggesting}>
                      {isSuggesting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                      <span className="ml-2 hidden md:inline">Suggest</span>
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {field.value.map((tag) => (
                      <Badge key={tag} variant="secondary" className="pr-1">
                        {tag}
                        <button type="button" onClick={() => removeTag(tag)} className="ml-1 rounded-full p-0.5 hover:bg-destructive/20">
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                   <FormDescription>Keywords that describe the person's life, roles, and passions. Press Enter to add a tag.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="bio"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between">
                    <FormLabel className="text-lg">Biography</FormLabel>
                    <Button type="button" size="sm" variant="outline" onClick={handleGenerateBio} disabled={isGenerating}>
                       {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                       <span className="ml-2 hidden md:inline">Generate with AI</span>
                    </Button>
                  </div>
                  <FormControl>
                    <Textarea placeholder="Share their life story, memories, and what made them special..." className="min-h-[150px]" {...field} />
                  </FormControl>
                  <FormDescription>A biography to honor their memory. You can generate one based on the tags you've added.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormItem>
                <FormLabel className="text-lg">Media</FormLabel>
                <FormControl>
                    <Input id="media-upload" type="file" multiple onChange={handleFileUpload} accept="image/*,audio/*" className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"/>
                </FormControl>
                <FormDescription>Upload photos and voice recordings. Multiple files can be selected.</FormDescription>
                
                <div className="space-y-2 mt-4">
                  {Object.entries(uploadProgress).map(([name, progress]) => (
                    <div key={name}>
                       <p className="text-sm text-muted-foreground">{name}</p>
                       <Progress value={progress} className="h-2" />
                    </div>
                  ))}
                </div>

                {uploads.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                    {uploads.map((upload) => (
                      <div key={upload.url} className="relative group">
                        {upload.type === 'image' ? (
                          <img src={upload.url} alt={upload.name} className="rounded-md object-cover aspect-square"/>
                        ) : (
                          <div className="flex flex-col items-center justify-center aspect-square bg-muted rounded-md p-2">
                             <Mic className="h-8 w-8 text-muted-foreground"/>
                             <p className="text-xs text-center text-muted-foreground truncate w-full mt-2">{upload.name}</p>
                          </div>
                        )}
                        <button type="button" onClick={() => removeUpload(upload.url)} className="absolute top-1 right-1 bg-destructive/80 text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
            </FormItem>


            <FormField
              control={form.control}
              name="isPrivate"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Private Memorial</FormLabel>
                    <FormDescription>
                      If enabled, only you will be able to view this memorial.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <div className="flex justify-end">
              <Button type="submit" size="lg" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Memorial
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

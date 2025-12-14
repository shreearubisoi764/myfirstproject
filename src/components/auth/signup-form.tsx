'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { GlassCard, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/glass-card';
import { Leaf, Loader2 } from 'lucide-react';
import { initiateEmailSignUp, useAuth, setDocumentNonBlocking, useFirestore } from '@/firebase';
import { FirebaseError } from 'firebase/app';
import { doc, serverTimestamp } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const formSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
  userType: z.enum(['Farmer', 'Supplier', 'Expert'], {
    required_error: 'You need to select a user type.',
  }),
});

export function SignupForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    try {
      const userCredential = await auth.createUserWithEmailAndPassword(values.email, values.password);
      if (userCredential?.user) {
        const userProfileRef = doc(firestore, 'userProfiles', userCredential.user.uid);
        const profileData = {
          id: userCredential.user.uid,
          email: values.email,
          userType: values.userType,
          createdAt: serverTimestamp(),
        };
        setDocumentNonBlocking(userProfileRef, profileData, { merge: true });
        
        toast({
          title: 'Account Created!',
          description: 'You will be redirected to your dashboard.',
        });
        // The onAuthStateChanged listener in AppShell will handle the redirect.
      } else {
        // This case might not be hit if createUserWithEmailAndPassword throws an error for failure.
        // But it's good practice to handle it.
         toast({
          variant: 'destructive',
          title: 'Sign Up Failed',
          description: 'Could not create user. Please try again.',
        });
         setIsLoading(false);
      }
    } catch (error) {
      // The error handling is kept here to give immediate feedback to the user.
      if (error instanceof FirebaseError) {
        toast({
          variant: 'destructive',
          title: 'Sign Up Failed',
          description: error.message,
        });
      } else {
         toast({
          variant: 'destructive',
          title: 'An unexpected error occurred',
          description: 'Please try again.',
        });
      }
      setIsLoading(false);
    }
  };

  return (
    <GlassCard className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="flex justify-center items-center gap-3 mb-4">
            <Leaf className="h-8 w-8 text-primary" />
            <CardTitle className="text-3xl font-bold">Sproutify</CardTitle>
        </div>
        <CardDescription>Create your account to get started</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="farmer@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="******" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="userType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>I am a...</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your role" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Farmer">Farmer</SelectItem>
                      <SelectItem value="Supplier">Supplier</SelectItem>
                      <SelectItem value="Expert">Expert</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                'Sign Up'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
       <CardFooter className="flex justify-center text-sm">
        <p>Already have an account?&nbsp;</p>
        <Link href="/login" className="text-primary hover:underline">
          Log in
        </Link>
      </CardFooter>
    </GlassCard>
  );
}

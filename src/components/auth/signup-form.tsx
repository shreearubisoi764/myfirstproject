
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
import { useAuth, setDocumentNonBlocking, useFirestore } from '@/firebase';
import { FirebaseError } from 'firebase/app';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, serverTimestamp } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/context/language-provider';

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
  const { t } = useLanguage();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);

    createUserWithEmailAndPassword(auth, values.email, values.password)
      .then(userCredential => {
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
              title: t.auth.accountCreated,
              description: t.auth.accountCreatedDescription,
            });
            // The onAuthStateChanged listener in AppShell will handle the redirect.
        }
      })
      .catch((error) => {
        if (error instanceof FirebaseError) {
            toast({
              variant: 'destructive',
              title: t.auth.signUpFailed,
              description: error.message,
            });
          } else {
             toast({
              variant: 'destructive',
              title: t.auth.unexpectedError,
              description: t.auth.tryAgain,
            });
          }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <GlassCard className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="flex justify-center items-center gap-3 mb-4">
            <Leaf className="h-8 w-8 text-primary" />
            <CardTitle className="text-3xl font-bold">{t.auth.signupTitle}</CardTitle>
        </div>
        <CardDescription>{t.auth.signupDescription}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.auth.emailLabel}</FormLabel>
                  <FormControl>
                    <Input placeholder={t.auth.emailPlaceholder} {...field} />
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
                  <FormLabel>{t.auth.passwordLabel}</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder={t.auth.passwordPlaceholder} {...field} />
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
                  <FormLabel>{t.auth.userTypeLabel}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={t.auth.userTypePlaceholder} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Farmer">{t.auth.userTypeFarmer}</SelectItem>
                      <SelectItem value="Supplier">{t.auth.userTypeSupplier}</SelectItem>
                      <SelectItem value="Expert">{t.auth.userTypeExpert}</SelectItem>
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
                  {t.auth.creatingAccount}
                </>
              ) : (
                t.auth.signupButton
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
       <CardFooter className="flex justify-center text-sm">
        <p>{t.auth.haveAccount}&nbsp;</p>
        <Link href="/login" className="text-primary hover:underline">
          {t.auth.logIn}
        </Link>
      </CardFooter>
    </GlassCard>
  );
}

    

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
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { GlassCard, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/glass-card';
import { Leaf, Loader2 } from 'lucide-react';
import { initiateEmailSignIn, useAuth } from '@/firebase';
import { FirebaseError } from 'firebase/app';
import Link from 'next/link';
import { useLanguage } from '@/context/language-provider';

const formSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const auth = useAuth();
  const { t } = useLanguage();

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
      initiateEmailSignIn(auth, values.email, values.password);
      // The auth state change will be handled by the onAuthStateChanged listener in FirebaseProvider
      // which will then redirect the user. We can show a toast in the meantime.
      toast({
        title: t.auth.signingIn,
        description: t.auth.signingInDescription,
      });
    } catch (error) {
      if (error instanceof FirebaseError) {
        toast({
          variant: 'destructive',
          title: t.auth.loginFailed,
          description: error.message,
        });
      } else {
         toast({
          variant: 'destructive',
          title: t.auth.unexpectedError,
          description: t.auth.tryAgain,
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
            <CardTitle className="text-3xl font-bold">{t.auth.loginTitle}</CardTitle>
        </div>
        <CardDescription>{t.auth.loginDescription}</CardDescription>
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
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t.auth.pleaseWait}
                </>
              ) : (
                t.auth.loginButton
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="flex justify-center text-sm">
        <p>{t.auth.noAccount}&nbsp;</p>
        <Link href="/signup" className="text-primary hover:underline">
          {t.auth.signUp}
        </Link>
      </CardFooter>
    </GlassCard>
  );
}

    
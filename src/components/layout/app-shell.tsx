
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Stethoscope,
  MessagesSquare,
  Store,
  Menu,
  Leaf,
  LogOut,
  User as UserIcon,
  Settings,
  ShoppingBag,
} from 'lucide-react';
import React, { useEffect } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useUser, useAuth } from '@/firebase';
import { useLanguage } from '@/context/language-provider';
import { languages, translations } from '@/lib/i18n';

const navItems = [
  { href: '/', labelKey: 'dashboard', icon: LayoutDashboard },
  { href: '/diagnose', labelKey: 'diagnose', icon: Stethoscope },
  { href: '/chat', labelKey: 'chat', icon: MessagesSquare },
  { href: '/marketplace', labelKey: 'marketplace', icon: Store },
  { href: '/orders', labelKey: 'orders', icon: ShoppingBag },
  { href: '/settings', labelKey: 'settings', icon: Settings },
];

function NavLink({ item, isMobile = false }: { item: typeof navItems[0], isMobile?: boolean }) {
  const pathname = usePathname();
  const { language } = useLanguage();
  const isActive = pathname === item.href;
  const t = translations[language];


  return (
    <Link
        href={item.href}
        className={cn(
          'flex items-center gap-3 rounded-lg px-3 py-2 text-white/80 transition-all hover:text-white hover:bg-white/10',
          isActive && 'bg-white/20 text-white',
          isMobile && 'text-lg'
        )}
    >
        <item.icon className="h-5 w-5" />
        {t.nav[item.labelKey as keyof typeof t.nav]}
    </Link>
  );
}

function SidebarNav({ onLinkClick }: { onLinkClick?: () => void }) {
    return (
        <nav className="grid items-start gap-2">
            {navItems.map((item) => (
              <div key={item.href} onClick={onLinkClick}>
                <NavLink item={item} />
              </div>
            ))}
        </nav>
    );
}

function UserMenu() {
    const { user } = useUser();
    const auth = useAuth();
    const router = useRouter();
    const { t } = useLanguage();

    const handleLogout = async () => {
        await auth.signOut();
        router.push('/login');
    };

    if (!user) {
        return (
             <Button variant="outline" onClick={() => router.push('/login')}>{t.auth.loginButton}</Button>
        );
    }
    
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="icon" className="rounded-full bg-white/20 border-white/30">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={user.photoURL ?? "https://picsum.photos/seed/user/100/100"} alt={user.displayName ?? 'User'} />
                        <AvatarFallback>{user.email?.charAt(0).toUpperCase() ?? 'U'}</AvatarFallback>
                    </Avatar>
                    <span className="sr-only">Toggle user menu</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-black/50 backdrop-blur-lg text-white border-white/20">
                <DropdownMenuItem className="focus:bg-white/20 focus:text-white" onClick={() => router.push('/settings')}>
                    <UserIcon className="mr-2 h-4 w-4" />
                    <span>{t.userMenu.profile}</span>
                </DropdownMenuItem>
                 <DropdownMenuItem className="focus:bg-white/20 focus:text-white" onClick={() => router.push('/orders')}>
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    <span>{t.nav.orders}</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/20" />
                <DropdownMenuItem onClick={handleLogout} className="focus:bg-destructive/50 focus:text-white">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>{t.userMenu.logout}</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}


export function AppShell({ children }: { children: React.ReactNode }) {
    const [mobileNavOpen, setMobileNavOpen] = React.useState(false);
    const { user, isUserLoading } = useUser();
    const router = useRouter();
    const pathname = usePathname();
    const { language, setLanguage } = useLanguage();
    const t = translations[language];

    useEffect(() => {
        if (!isUserLoading && !user && pathname !== '/login' && pathname !== '/signup') {
            router.push('/login');
        }
        if (!isUserLoading && user && (pathname === '/login' || pathname === '/signup')) {
            router.push('/');
        }
    }, [user, isUserLoading, router, pathname]);

    const protectedRoutes = ['/login', '/signup'];
    if (isUserLoading || (!user && !protectedRoutes.includes(pathname))) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Leaf className="h-12 w-12 animate-spin text-primary" />
            </div>
        )
    }

    if (protectedRoutes.includes(pathname)) {
        return <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 overflow-auto h-screen">{children}</main>;
    }


  return (
    <div className="grid min-h-screen w-full md:grid-cols-[280px_1fr]">
      <div className="hidden border-r border-white/20 bg-black/10 backdrop-blur-md md:block">
        <div className="flex h-full max-h-screen flex-col gap-4 p-4">
            <div className="flex h-16 items-center px-4">
                <Link href="/" className="flex items-center gap-3 font-semibold text-white">
                    <Leaf className="h-8 w-8 text-primary" />
                    <span className="text-2xl font-bold">Sproutify</span>
                </Link>
            </div>
            <div className="flex-1">
                <SidebarNav />
            </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-16 items-center gap-4 border-b border-white/20 bg-black/10 px-4 md:px-6 sticky top-0 z-30 backdrop-blur-sm">
            <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
                <SheetTrigger asChild>
                    <Button
                        variant="outline"
                        size="icon"
                        className="shrink-0 md:hidden bg-transparent border-white/50 text-white"
                    >
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="flex flex-col bg-black/50 backdrop-blur-lg border-r-0 text-white p-0">
                    <SheetHeader className="p-4 border-b border-white/20">
                      <SheetTitle className="sr-only">Main Menu</SheetTitle>
                      <Link href="/" className="flex items-center gap-3 text-lg font-semibold text-white">
                          <Leaf className="h-7 w-7 text-primary" />
                          <span>Sproutify</span>
                      </Link>
                    </SheetHeader>
                    <div className="mt-5 p-4">
                      <SidebarNav onLinkClick={() => setMobileNavOpen(false)} />
                    </div>
                </SheetContent>
            </Sheet>
            <div className="w-full flex-1">
                {/* Can add breadcrumbs or search here */}
            </div>
            <Select value={language} onValueChange={(value) => setLanguage(value as keyof typeof translations)}>
                <SelectTrigger className="w-[150px] bg-transparent border-white/50 text-white focus:ring-primary">
                    <SelectValue placeholder={t.language} />
                </SelectTrigger>
                <SelectContent className="bg-black/50 backdrop-blur-lg text-white border-white/20 max-h-96">
                   {Object.entries(languages).map(([key, value]) => (
                     <SelectItem key={key} value={key} className="focus:bg-white/20 focus:text-white">
                       {value}
                     </SelectItem>
                   ))}
                </SelectContent>
            </Select>
            <UserMenu />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

    
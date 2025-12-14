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
} from 'lucide-react';
import React, { useEffect } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useUser, useAuth } from '@/firebase';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/diagnose', label: 'Diagnose', icon: Stethoscope },
  { href: '/chat', label: 'Expert Chat', icon: MessagesSquare },
  { href: '/marketplace', label: 'Marketplace', icon: Store },
  { href: '/settings', label: 'Settings', icon: Settings },
];

function NavLink({ item, isMobile = false }: { item: typeof navItems[0], isMobile?: boolean }) {
  const pathname = usePathname();
  const isActive = pathname === item.href;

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
        {item.label}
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

    const handleLogout = async () => {
        await auth.signOut();
        router.push('/login');
    };

    if (!user) {
        return (
             <Button variant="outline" onClick={() => router.push('/login')}>Login</Button>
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
                <DropdownMenuItem className="focus:bg-white/20 focus:text-white">
                    <UserIcon className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/20" />
                <DropdownMenuItem onClick={handleLogout} className="focus:bg-destructive/50 focus:text-white">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Logout</span>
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
                <SheetContent side="left" className="flex flex-col bg-black/50 backdrop-blur-lg border-r-0 text-white">
                    <div className="flex h-16 items-center px-4 border-b border-white/20">
                        <Link href="/" className="flex items-center gap-3 text-lg font-semibold text-white">
                            <Leaf className="h-7 w-7 text-primary" />
                            <span>Sproutify</span>
                        </Link>
                    </div>
                    <div className="mt-5">
                      <SidebarNav onLinkClick={() => setMobileNavOpen(false)} />
                    </div>
                </SheetContent>
            </Sheet>
            <div className="w-full flex-1">
                {/* Can add breadcrumbs or search here */}
            </div>
            <Select defaultValue="en">
                <SelectTrigger className="w-[150px] bg-transparent border-white/50 text-white focus:ring-primary">
                    <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent className="bg-black/50 backdrop-blur-lg text-white border-white/20 max-h-96">
                    <SelectItem value="en" className="focus:bg-white/20 focus:text-white">English</SelectItem>
                    <SelectItem value="hi" className="focus:bg-white/20 focus:text-white">हिन्दी (Hindi)</SelectItem>
                    <SelectItem value="bn" className="focus:bg-white/20 focus:text-white">বাংলা (Bengali)</SelectItem>
                    <SelectItem value="te" className="focus:bg-white/20 focus:text-white">తెలుగు (Telugu)</SelectItem>
                    <SelectItem value="mr" className="focus:bg-white/20 focus:text-white">मराठी (Marathi)</SelectItem>
                    <SelectItem value="ta" className="focus:bg-white/20 focus:text-white">தமிழ் (Tamil)</SelectItem>
                    <SelectItem value="ur" className="focus:bg-white/20 focus:text-white">اردو (Urdu)</SelectItem>
                    <SelectItem value="gu" className="focus:bg-white/20 focus:text-white">ગુજરાતી (Gujarati)</SelectItem>
                    <SelectItem value="kn" className="focus:bg-white/20 focus:text-white">ಕನ್ನಡ (Kannada)</SelectItem>
                    <SelectItem value="or" className="focus:bg-white/20 focus:text-white">ଓଡ଼ିଆ (Odia)</SelectItem>
                    <SelectItem value="ml" className="focus:bg-white/20 focus_text-white">മലയാളം (Malayalam)</SelectItem>
                    <SelectItem value="pa" className="focus:bg-white/20 focus:text-white">ਪੰਜਾਬੀ (Punjabi)</SelectItem>
                    <SelectItem value="as" className="focus:bg-white/20 focus:text-white">অসমীয়া (Assamese)</SelectItem>
                    <SelectItem value="mai" className="focus:bg-white/20 focus:text-white">मैथिली (Maithili)</SelectItem>
                    <SelectItem value="sa" className="focus:bg-white/20 focus:text-white">संस्कृतम् (Sanskrit)</SelectItem>
                    <SelectItem value="sat" className="focus:bg-white/20 focus:text-white">ᱥᱟᱱᱛᱟᱲᱤ (Santali)</SelectItem>
                    <SelectItem value="ks" className="focus:bg-white/20 focus:text-white">کٲشُر (Kashmiri)</SelectItem>
                    <SelectItem value="ne" className="focus:bg-white/20 focus:text-white">नेपाली (Nepali)</SelectItem>
                    <SelectItem value="kok" className="focus:bg-white/20 focus:text-white">कोंकणी (Konkani)</SelectItem>
                    <SelectItem value="sd" className="focus:bg-white/20 focus:text-white">सिंधी (Sindhi)</SelectItem>
                    <SelectItem value="mni" className="focus:bg-white/20 focus:text-white">ꯃꯤꯇꯩꯂꯣꯟ (Manipuri)</SelectItem>
                    <SelectItem value="brx" className="focus:bg-white/20 focus:text-white">बर' (Bodo)</SelectItem>
                    <SelectItem value="doi" className="focus:bg-white/20 focus:text-white">डोगरी (Dogri)</SelectItem>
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

import { GlassCard, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/glass-card';
import { Settings as SettingsIcon, User, History, Languages, Bell, HelpCircle, WifiOff } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const settingsItems = [
    { icon: User, title: 'Farm Details', description: 'Update your farm information and profile.', href: '#' },
    { icon: History, title: 'Crop History', description: 'View your past crop cycles and performance.', href: '#' },
    { icon: Languages, title: 'Language', description: 'Change the application language.', href: '#' },
    { icon: Bell, title: 'Notifications', description: 'Manage your alert preferences.', href: '#' },
    { icon: WifiOff, title: 'Offline Mode', description: 'Manage offline data and settings.', href: '#' },
    { icon: HelpCircle, title: 'Help & Support', description: 'Get help and contact support.', href: '#' },
]

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <GlassCard>
        <CardHeader>
          <div className="flex items-center gap-4">
            <SettingsIcon className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="text-2xl">Settings</CardTitle>
              <CardDescription>Manage your account and application preferences.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col">
                {settingsItems.map((item, index) => (
                    <React.Fragment key={item.title}>
                        <Link href={item.href} className="w-full">
                            <div className="flex items-center p-4 rounded-lg hover:bg-white/10 transition-colors">
                                <item.icon className="w-6 h-6 mr-4 text-primary" />
                                <div className="flex-grow">
                                    <p className="font-semibold">{item.title}</p>
                                    <p className="text-sm text-foreground/70">{item.description}</p>
                                </div>
                                <Button variant="ghost" size="icon">
                                    <ChevronRight className="w-5 h-5" />
                                </Button>
                            </div>
                        </Link>
                        {index < settingsItems.length - 1 && <Separator className="bg-white/20" />}
                    </React.Fragment>
                ))}
            </div>
        </CardContent>
      </GlassCard>
    </div>
  );
}

// Need to add ChevronRight to lucide-react imports if not present
// For now, let's define a placeholder
const ChevronRight = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m9 18 6-6-6-6"/></svg>
)

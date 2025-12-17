
'use client';

import { GlassCard, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/glass-card';
import { Settings as SettingsIcon, User, History, Languages, Bell, HelpCircle, WifiOff, ChevronRight } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import React from 'react';
import { useLanguage } from '@/context/language-provider';

export default function SettingsPage() {
  const { t } = useLanguage();

  const settingsItems = [
    { icon: User, title: t.settings.farmDetails.title, description: t.settings.farmDetails.description, href: '#' },
    { icon: History, title: t.settings.cropHistory.title, description: t.settings.cropHistory.description, href: '#' },
    { icon: Languages, title: t.settings.language.title, description: t.settings.language.description, href: '#' },
    { icon: Bell, title: t.settings.notifications.title, description: t.settings.notifications.description, href: '#' },
    { icon: WifiOff, title: t.settings.offlineMode.title, description: t.settings.offlineMode.description, href: '#' },
    { icon: HelpCircle, title: t.settings.help.title, description: t.settings.help.description, href: '#' },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      <GlassCard>
        <CardHeader>
          <div className="flex items-center gap-4">
            <SettingsIcon className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="text-2xl">{t.settings.title}</CardTitle>
              <CardDescription>{t.settings.description}</CardDescription>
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

    
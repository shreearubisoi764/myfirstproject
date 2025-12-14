'use client';

import { GlassCard, CardHeader, CardTitle, CardContent } from '@/components/ui/glass-card';
import { useLanguage } from '@/context/language-provider';

export function CropHealthTracker() {
  const { t } = useLanguage();

  const timelineEvents = [
    { date: 'June 1, 2024', event: t.dashboard.cropHealth.events.sowing.title, crop: 'Wheat', icon: '🌱', description: t.dashboard.cropHealth.events.sowing.description },
    { date: 'June 15, 2024', event: t.dashboard.cropHealth.events.fertilizer.title, crop: 'Wheat', icon: '💊', description: t.dashboard.cropHealth.events.fertilizer.description },
    { date: 'July 5, 2024', event: t.dashboard.cropHealth.events.pesticide.title, crop: 'Wheat', icon: '🐞', description: t.dashboard.cropHealth.events.pesticide.description },
    { date: 'August 20, 2024', event: t.dashboard.cropHealth.events.harvest.title, crop: 'Wheat', icon: '🌾', description: t.dashboard.cropHealth.events.harvest.description },
  ];

  return (
    <GlassCard className="h-full">
      <CardHeader>
        <CardTitle className="text-xl">{t.dashboard.cropHealth.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative pl-4">
          <div className="absolute left-4 top-0 h-full w-0.5 bg-primary/30 rounded" />
          <div className="space-y-8">
            {timelineEvents.map((item, index) => (
              <div key={index} className="relative flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center -ml-6 mt-1 ring-4 ring-background/80">
                  <span className="text-lg">{item.icon}</span>
                </div>
                <div className="flex-grow">
                    <div className="flex justify-between items-center">
                        <p className="font-bold">{item.event}</p>
                        <p className="text-sm text-foreground/80">{item.date}</p>
                    </div>
                  <p className="text-sm text-foreground/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </GlassCard>
  );
}

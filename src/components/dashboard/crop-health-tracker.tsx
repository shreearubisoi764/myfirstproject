
'use client';

import { useState, useEffect } from 'react';
import { GlassCard, CardHeader, CardTitle, CardContent } from '@/components/ui/glass-card';
import { useLanguage } from '@/context/language-provider';
import { getCropHealthTimeline, type CropHealthTimelineOutput } from '@/ai/flows/get-crop-health-timeline';
import { Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useDebounce } from '@/hooks/use-debounce';

const TimelineSkeleton = () => (
  <div className="space-y-8 pl-4">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="flex items-start gap-4">
        <Skeleton className="w-8 h-8 rounded-full -ml-6 mt-1" />
        <div className="flex-grow space-y-2">
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </div>
    ))}
  </div>
);

export function CropHealthTracker({ location }: { location: string }) {
  const { t } = useLanguage();
  const [timelineData, setTimelineData] = useState<CropHealthTimelineOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const debouncedLocation = useDebounce(location, 500);

  useEffect(() => {
    const fetchTimeline = async () => {
      if (!debouncedLocation) return;
      setIsLoading(true);
      try {
        const data = await getCropHealthTimeline({ location: debouncedLocation });
        setTimelineData(data);
      } catch (error) {
        console.error("Failed to fetch crop health timeline:", error);
        setTimelineData(null); // Or set some error state
      } finally {
        setIsLoading(false);
      }
    };
    fetchTimeline();
  }, [debouncedLocation]);

  return (
    <GlassCard className="h-full">
      <CardHeader>
        <CardTitle className="text-xl">
          {isLoading && !timelineData ? (
            <Skeleton className="h-6 w-2/3" />
          ) : (
            `${t.dashboard.cropHealth.title}: ${timelineData?.cropName || '...'}`
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? <TimelineSkeleton /> : timelineData ? (
          <div className="relative pl-4">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-primary/30 rounded" />
            <div className="space-y-8">
              {timelineData?.timeline.map((item, index) => (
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
        ) : (
          <div className="text-center text-foreground/70">{t.dashboard.cropHealth.couldNotLoad}</div>
        )}
      </CardContent>
    </GlassCard>
  );
}

    
import { GlassCard, CardHeader, CardTitle, CardContent } from '@/components/ui/glass-card';

const timelineEvents = [
  { date: 'June 1, 2024', event: 'Sowing', crop: 'Wheat', icon: '🌱', description: 'Planted high-yield wheat seeds.' },
  { date: 'June 15, 2024', event: 'Fertilizer', crop: 'Wheat', icon: '💊', description: 'Applied first round of nitrogen fertilizer.' },
  { date: 'July 5, 2024', event: 'Pesticide', crop: 'Wheat', icon: '🐞', description: 'Sprayed for common pests.' },
  { date: 'August 20, 2024', event: 'Harvest', crop: 'Wheat', icon: '🌾', description: 'Harvesting scheduled, expected yield is high.' },
];

export function CropHealthTracker() {
  return (
    <GlassCard className="h-full">
      <CardHeader>
        <CardTitle className="text-xl">Crop Health Timeline: Wheat</CardTitle>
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


'use client';
import { useState, useEffect } from 'react';
import { GlassCard, CardHeader, CardTitle, CardContent } from '@/components/ui/glass-card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { useLanguage } from '@/context/language-provider';
import { getSoilHealthData, type SoilHealthOutput } from '@/ai/flows/get-soil-health-data';
import { Skeleton } from '../ui/skeleton';
import { useDebounce } from '@/hooks/use-debounce';

const chartConfig = {
    value: { label: 'Value' },
    ph: { label: 'pH', color: 'hsl(var(--chart-1))'},
    moisture: { label: 'Moisture', color: 'hsl(var(--chart-2))'},
    nitrogen: { label: 'Nitrogen', color: 'hsl(var(--chart-3))'},
    phosphorus: { label: 'Phosphorus', color: 'hsl(var(--chart-4))'},
    potassium: { label: 'Potassium', color: 'hsl(var(--chart-5))'},
};

const ChartSkeleton = () => (
    <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-5 flex-1" />
            </div>
        ))}
    </div>
);

export function SoilHealthData({ location }: { location: string }) {
  const { t } = useLanguage();
  const [soilHealthData, setSoilHealthData] = useState<SoilHealthOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const debouncedLocation = useDebounce(location, 500);

  useEffect(() => {
    const fetchSoilData = async () => {
      if (!debouncedLocation) return;
      setIsLoading(true);
      try {
        const data = await getSoilHealthData({ location: debouncedLocation });
        setSoilHealthData(data);
      } catch (error) {
        console.error("Failed to fetch soil health data:", error);
        setSoilHealthData(null);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSoilData();
  }, [debouncedLocation]);

  const formattedData = soilHealthData ? [
    { name: t.dashboard.soilHealth.metrics.ph, value: soilHealthData.ph, fill: "var(--color-ph)" },
    { name: t.dashboard.soilHealth.metrics.moisture, value: soilHealthData.moisture, fill: "var(--color-moisture)" },
    { name: t.dashboard.soilHealth.metrics.nitrogen, value: soilHealthData.nitrogen, fill: "var(--color-nitrogen)" },
    { name: t.dashboard.soilHealth.metrics.phosphorus, value: soilHealthData.phosphorus, fill: "var(--color-phosphorus)" },
    { name: t.dashboard.soilHealth.metrics.potassium, value: soilHealthData.potassium, fill: "var(--color-potassium)" },
  ] : [];

  return (
    <GlassCard className="h-full">
      <CardHeader>
        <CardTitle className="text-xl">{t.dashboard.soilHealth.title}</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? <ChartSkeleton /> : soilHealthData ? (
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <ResponsiveContainer>
                    <BarChart data={formattedData} layout="vertical" margin={{ left: 20, right: 20 }}>
                        <XAxis type="number" hide />
                        <YAxis
                            dataKey="name"
                            type="category"
                            tickLine={false}
                            axisLine={false}
                            stroke="hsl(var(--card-foreground))"
                            tick={{ fillOpacity: 0.8 }}
                            width={110}
                        />
                        <ChartTooltip
                            cursor={{ fill: 'hsla(var(--card-foreground), 0.1)' }}
                            content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Bar dataKey="value" radius={[0, 4, 4, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </ChartContainer>
        ) : (
            <div className="text-center text-foreground/70">{t.dashboard.soilHealth.couldNotLoad}</div>
        )}
      </CardContent>
    </GlassCard>
  );
}

    
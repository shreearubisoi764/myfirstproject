'use client';
import { GlassCard, CardHeader, CardTitle, CardContent } from '@/components/ui/glass-card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';

const soilData = [
  { name: 'pH', value: 6.8, fill: "var(--color-ph)" },
  { name: 'Moisture (%)', value: 45, fill: "var(--color-moisture)" },
  { name: 'Nitrogen (kg/ha)', value: 120, fill: "var(--color-nitrogen)" },
  { name: 'Phosphorus (kg/ha)', value: 55, fill: "var(--color-phosphorus)" },
  { name: 'Potassium (kg/ha)', value: 150, fill: "var(--color-potassium)" },
];

const chartConfig = {
    value: { label: 'Value' },
    ph: { label: 'pH', color: 'hsl(var(--chart-1))'},
    moisture: { label: 'Moisture', color: 'hsl(var(--chart-2))'},
    nitrogen: { label: 'Nitrogen', color: 'hsl(var(--chart-3))'},
    phosphorus: { label: 'Phosphorus', color: 'hsl(var(--chart-4))'},
    potassium: { label: 'Potassium', color: 'hsl(var(--chart-5))'},
};

export function SoilHealthData() {
  return (
    <GlassCard className="h-full">
      <CardHeader>
        <CardTitle className="text-xl">Soil Health</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer>
                <BarChart data={soilData} layout="vertical" margin={{ left: 20, right: 20 }}>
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
      </CardContent>
    </GlassCard>
  );
}

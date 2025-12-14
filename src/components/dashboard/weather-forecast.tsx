'use client';

import { Sun, CloudSun, CloudRain, Wind, Thermometer, Snowflake } from 'lucide-react';
import { GlassCard, CardHeader, CardTitle, CardContent } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/context/language-provider';

export function WeatherForecast() {
  const { t } = useLanguage();

  const hourlyForecast = [
    { time: '3 PM', temp: 28, icon: Sun },
    { time: '4 PM', temp: 27, icon: Sun },
    { time: '5 PM', temp: 26, icon: CloudSun },
    { time: '6 PM', temp: 25, icon: CloudSun },
    { time: '7 PM', temp: 24, icon: CloudRain },
    { time: '8 PM', temp: 23, icon: CloudRain },
  ];
  
  const dailyForecast = [
    { day: t.dashboard.weather.days.mon, high: 29, low: 22, icon: Sun },
    { day: t.dashboard.weather.days.tue, high: 30, low: 23, icon: Sun },
    { day: t.dashboard.weather.days.wed, high: 28, low: 21, icon: CloudRain },
    { day: t.dashboard.weather.days.thu, high: 27, low: 20, icon: CloudSun },
    { day: t.dashboard.weather.days.fri, high: 29, low: 22, icon: Sun },
  ];

  return (
    <GlassCard>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl">{t.dashboard.weather.title} - {t.dashboard.weather.location}</CardTitle>
        <Badge variant="destructive" className="bg-destructive/80 backdrop-blur-sm">
          <Snowflake className="w-4 h-4 mr-2" /> {t.dashboard.weather.frostAlert}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="flex items-start gap-4">
                <Sun className="w-20 h-20 text-amber-400" />
                <div>
                <p className="text-6xl font-bold">28°C</p>
                <p className="text-foreground/80">{t.dashboard.weather.clearSky}</p>
                </div>
            </div>
            <div className="space-y-2 text-left md:text-right">
                <div className="flex items-center gap-2 md:justify-end">
                <Thermometer className="w-5 h-5" />
                <span>{t.dashboard.weather.feelsLike} 30°C</span>
                </div>
                <div className="flex items-center gap-2 md:justify-end">
                <Wind className="w-5 h-5" />
                <span>12 km/h</span>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">{t.dashboard.weather.hourlyForecast}</h3>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
              {hourlyForecast.map((hour) => (
                <div key={hour.time} className="p-2 rounded-lg bg-white/10">
                  <p className="text-sm font-medium">{hour.time}</p>
                  <hour.icon className="w-8 h-8 mx-auto my-1 text-amber-400" />
                  <p className="font-semibold">{hour.temp}°</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">{t.dashboard.weather.fiveDayForecast}</h3>
            <div className="space-y-2">
              {dailyForecast.map((day) => (
                <div key={day.day} className="flex justify-between items-center p-2 rounded-lg bg-white/10">
                  <p className="font-medium w-12">{day.day}</p>
                  <day.icon className="w-6 h-6 text-amber-400" />
                  <p className="text-sm w-24 text-right">
                    <span className="font-semibold">{day.high}°</span> / <span className="text-foreground/70">{day.low}°</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </GlassCard>
  );
}

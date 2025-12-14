'use client';

import { useState } from 'react';
import { Sun, CloudSun, CloudRain, Wind, Thermometer, Snowflake, MapPin } from 'lucide-react';
import { GlassCard, CardHeader, CardTitle, CardContent } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/context/language-provider';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function WeatherForecast() {
  const { t } = useLanguage();
  const [location, setLocation] = useState('Pune, India');
  const [tempLocation, setTempLocation] = useState(location);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Mock data - in a real app, this would be fetched based on location
  const [temperature, setTemperature] = useState(28);

  const hourlyForecast = [
    { time: '3 PM', temp: temperature, icon: Sun },
    { time: '4 PM', temp: temperature - 1, icon: Sun },
    { time: '5 PM', temp: temperature - 2, icon: CloudSun },
    { time: '6 PM', temp: temperature - 3, icon: CloudSun },
    { time: '7 PM', temp: temperature - 4, icon: CloudRain },
    { time: '8 PM', temp: temperature - 5, icon: CloudRain },
  ];
  
  const dailyForecast = [
    { day: t.dashboard.weather.days.mon, high: temperature + 1, low: 22, icon: Sun },
    { day: t.dashboard.weather.days.tue, high: temperature + 2, low: 23, icon: Sun },
    { day: t.dashboard.weather.days.wed, high: temperature, low: 21, icon: CloudRain },
    { day: t.dashboard.weather.days.thu, high: temperature - 1, low: 20, icon: CloudSun },
    { day: t.dashboard.weather.days.fri, high: temperature + 1, low: 22, icon: Sun },
  ];

  const handleLocationChange = () => {
    setLocation(tempLocation);
    // Simulate temperature change for new location
    setTemperature(Math.floor(Math.random() * (35 - 15 + 1) + 15));
    setIsDialogOpen(false);
  }

  return (
    <GlassCard>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <MapPin className="w-6 h-6 text-primary" />
          <CardTitle className="text-xl">{t.dashboard.weather.title} - {location}</CardTitle>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm">Change</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-black/50 backdrop-blur-lg border-white/30 text-white">
              <DialogHeader>
                <DialogTitle>Change Location</DialogTitle>
                <DialogDescription>
                  Enter a new location to see the weather forecast.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="location" className="text-right">
                    Location
                  </Label>
                  <Input
                    id="location"
                    value={tempLocation}
                    onChange={(e) => setTempLocation(e.target.value)}
                    className="col-span-3 bg-white/20 border-white/30"
                    placeholder="e.g. Mumbai, India"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleLocationChange}>Update Location</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        <Badge variant="destructive" className="bg-destructive/80 backdrop-blur-sm">
          <Snowflake className="w-4 h-4 mr-2" /> {t.dashboard.weather.frostAlert}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="flex items-start gap-4">
                <Sun className="w-20 h-20 text-amber-400" />
                <div>
                <p className="text-6xl font-bold">{temperature}°C</p>
                <p className="text-foreground/80">{t.dashboard.weather.clearSky}</p>
                </div>
            </div>
            <div className="space-y-2 text-left md:text-right">
                <div className="flex items-center gap-2 md:justify-end">
                <Thermometer className="w-5 h-5" />
                <span>{t.dashboard.weather.feelsLike} {temperature + 2}°C</span>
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

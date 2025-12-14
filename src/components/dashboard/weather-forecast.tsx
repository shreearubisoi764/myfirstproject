'use client';

import { useState, useEffect } from 'react';
import { Sun, Cloud, CloudSun, CloudRain, Wind, Thermometer, Snowflake, MapPin, Loader2, AlertTriangle } from 'lucide-react';
import { GlassCard, CardHeader, CardTitle, CardContent } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/context/language-provider';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getWeatherData, type WeatherDataOutput } from '@/ai/flows/get-weather-data';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import Image from 'next/image';

const WeatherIcon = ({ iconCode, ...props }: { iconCode: string, className?: string}) => {
    // WeatherAPI.com provides a full URL for the icon
    if (iconCode.startsWith('https://')) {
        return <Image src={iconCode} alt="Weather icon" width={64} height={64} {...props} />;
    }
    // Fallback for any other system - not currently used
    const FallbackIcon = Cloud;
    return <FallbackIcon {...props} />;
};


export function WeatherForecast() {
  const { t } = useLanguage();
  const [location, setLocation] = useState('Pune, India');
  const [tempLocation, setTempLocation] = useState(location);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [weatherData, setWeatherData] = useState<WeatherDataOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchWeather = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getWeatherData({ location });
        setWeatherData(data);
      } catch (e: any) {
        console.error("Failed to fetch weather data:", e);
        setError(e.message || "Could not load weather data. Please check your API key and location.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchWeather();
  }, [location]);

  const handleLocationChange = () => {
    setLocation(tempLocation);
    setIsDialogOpen(false);
  }
  
  const MainWeatherDisplay = () => {
    if (!weatherData) return null;
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="flex items-start gap-4">
                <WeatherIcon iconCode={weatherData.icon} className="w-20 h-20 text-amber-400" />
                <div>
                <p className="text-6xl font-bold">{weatherData.temperature}°C</p>
                <p className="text-foreground/80 capitalize">{weatherData.description}</p>
                </div>
            </div>
            <div className="space-y-2 text-left md:text-right">
                <div className="flex items-center gap-2 md:justify-end">
                <Thermometer className="w-5 h-5" />
                <span>{t.dashboard.weather.feelsLike} {weatherData.feels_like}°C</span>
                </div>
                <div className="flex items-center gap-2 md:justify-end">
                <Wind className="w-5 h-5" />
                <span>{weatherData.wind_speed} km/h</span>
                </div>
            </div>
        </div>
    )
  }

  const ForecastDisplay = () => {
    if (!weatherData) return null;
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">{t.dashboard.weather.hourlyForecast}</h3>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
              {weatherData.hourly.map((hour) => (
                <div key={hour.time} className="p-2 rounded-lg bg-white/10 flex flex-col items-center justify-center">
                  <p className="text-sm font-medium">{hour.time}</p>
                  <WeatherIcon iconCode={hour.icon} className="w-8 h-8 mx-auto my-1" width={32} height={32} />
                  <p className="font-semibold">{hour.temp}°</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">{t.dashboard.weather.fiveDayForecast}</h3>
            <div className="space-y-2">
              {weatherData.daily.map((day) => (
                <div key={day.day} className="flex justify-between items-center p-2 rounded-lg bg-white/10">
                  <p className="font-medium w-12">{day.day}</p>
                  <WeatherIcon iconCode={day.icon} className="w-6 h-6" width={24} height={24} />
                  <p className="text-sm w-24 text-right">
                    <span className="font-semibold">{day.high}°</span> / <span className="text-foreground/70">{day.low}°</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
    )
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
                    onKeyDown={(e) => e.key === 'Enter' && handleLocationChange()}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleLocationChange}>Update Location</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        {weatherData && weatherData.temperature < 5 &&
            <Badge variant="destructive" className="bg-blue-500/80 backdrop-blur-sm text-white">
                <Snowflake className="w-4 h-4 mr-2" /> {t.dashboard.weather.frostAlert}
            </Badge>
        }
      </CardHeader>
      <CardContent className="space-y-6">
        {isLoading && (
            <div className="flex justify-center items-center h-48">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
        )}
        {error && (
             <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>API Authentication Error</AlertTitle>
                <AlertDescription>
                    There seems to be an issue with the Weather API configuration. 
                    Please ensure your `WEATHERAPI_COM_KEY` is correct in your `.env.local` file and that it has been activated.
                    <br/><br/>
                    <span className="font-mono text-xs bg-black/20 p-1 rounded">Error: {error}</span>
                </AlertDescription>
            </Alert>
        )}
        {!isLoading && !error && weatherData && (
            <>
                <MainWeatherDisplay />
                <ForecastDisplay />
            </>
        )}
      </CardContent>
    </GlassCard>
  );
}

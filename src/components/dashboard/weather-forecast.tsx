
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Sun, Cloud, CloudSun, CloudRain, Wind, Thermometer, Snowflake, MapPin, Loader2, AlertTriangle } from 'lucide-react';
import { GlassCard, CardHeader, CardTitle, CardContent } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/context/language-provider';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getWeatherData, type WeatherDataOutput } from '@/ai/flows/get-weather-data';
import { getLocationSuggestions, type LocationSuggestion } from '@/ai/flows/get-location-suggestions';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import Image from 'next/image';
import { useDebounce } from '@/hooks/use-debounce';

const WeatherIcon = ({ iconCode, ...props }: { iconCode: string, className?: string}) => {
    // WeatherAPI.com provides a full URL for the icon
    if (iconCode.startsWith('https://')) {
        return <Image src={iconCode} alt="Weather icon" width={64} height={64} {...props} />;
    }
    // Fallback for any other system - not currently used
    const FallbackIcon = Cloud;
    return <FallbackIcon {...props} />;
};


export function WeatherForecast({ location, onLocationChange }: { location: string, onLocationChange: (location: string) => void }) {
  const { t } = useLanguage();
  const [tempLocation, setTempLocation] = useState(location);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [weatherData, setWeatherData] = useState<WeatherDataOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [isSuggestionLoading, setIsSuggestionLoading] = useState(false);
  const debouncedLocationQuery = useDebounce(tempLocation, 300);


  useEffect(() => {
    const fetchWeather = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getWeatherData({ location });
        setWeatherData(data);
      } catch (e: any) {
        console.error("Failed to fetch weather data:", e);
        setError(e.message || t.dashboard.weather.couldNotLoadWeather);
      } finally {
        setIsLoading(false);
      }
    };
    fetchWeather();
  }, [location, t.dashboard.weather.couldNotLoadWeather]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (debouncedLocationQuery.length > 2) {
        setIsSuggestionLoading(true);
        try {
          const result = await getLocationSuggestions({ query: debouncedLocationQuery });
          setSuggestions(result.suggestions);
        } catch (e) {
          console.error("Failed to fetch suggestions:", e);
          setSuggestions([]);
        } finally {
          setIsSuggestionLoading(false);
        }
      } else {
        setSuggestions([]);
      }
    };

    if (isDialogOpen) {
      fetchSuggestions();
    }
  }, [debouncedLocationQuery, isDialogOpen]);

  const handleLocationChange = () => {
    if (tempLocation) {
        onLocationChange(tempLocation);
    }
    setSuggestions([]);
    setIsDialogOpen(false);
  }

  const handleSuggestionClick = (suggestionName: string) => {
    setTempLocation(suggestionName);
    onLocationChange(suggestionName);
    setSuggestions([]);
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
          <Dialog open={isDialogOpen} onOpenChange={(open) => { setSuggestions([]); setTempLocation(location); setIsDialogOpen(open); }}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm">{t.dashboard.weather.change}</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-black/50 backdrop-blur-lg border-white/30 text-white">
              <DialogHeader>
                <DialogTitle>{t.dashboard.weather.changeLocationTitle}</DialogTitle>
                <DialogDescription>
                  {t.dashboard.weather.changeLocationDescription}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="location" className="text-right">
                    {t.dashboard.weather.locationLabel}
                  </Label>
                  <div className="col-span-3 relative">
                    <Input
                        id="location"
                        value={tempLocation}
                        onChange={(e) => setTempLocation(e.target.value)}
                        className="bg-white/20 border-white/30"
                        placeholder={t.dashboard.weather.locationPlaceholder}
                        autoComplete="off"
                        onKeyDown={(e) => e.key === 'Enter' && handleLocationChange()}
                    />
                     { (isSuggestionLoading || suggestions.length > 0) && (
                        <div className="absolute top-full mt-2 w-full bg-background/80 backdrop-blur-md border border-white/20 rounded-md shadow-lg z-10">
                            {isSuggestionLoading && <div className="p-2 text-sm text-center">{t.dashboard.weather.loading}</div>}
                            {!isSuggestionLoading && suggestions.map(suggestion => (
                                <div 
                                    key={suggestion.id} 
                                    className="p-2 hover:bg-white/20 cursor-pointer text-sm"
                                    onClick={() => handleSuggestionClick(`${suggestion.name}, ${suggestion.country}`)}
                                >
                                    {suggestion.name}, {suggestion.region}, {suggestion.country}
                                </div>
                            ))}
                        </div>
                    )}
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleLocationChange}>{t.dashboard.weather.updateLocationButton}</Button>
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
                <AlertTitle>{t.dashboard.weather.apiError}</AlertTitle>
                <AlertDescription>
                    {error}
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

    
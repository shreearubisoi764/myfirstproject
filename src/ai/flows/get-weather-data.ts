'use server';
/**
 * @fileOverview A flow to fetch weather data from an external API.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import fetch from 'node-fetch';

const WeatherDataInputSchema = z.object({
  location: z.string().describe('The city and country, e.g., "Pune, India"'),
});
export type WeatherDataInput = z.infer<typeof WeatherDataInputSchema>;

const WeatherDataOutputSchema = z.object({
  temperature: z.number(),
  feels_like: z.number(),
  wind_speed: z.number(),
  description: z.string(),
  icon: z.string(),
  hourly: z.array(z.object({
    time: z.string(),
    temp: z.number(),
    icon: z.string(),
  })),
  daily: z.array(z.object({
    day: z.string(),
    high: z.number(),
    low: z.number(),
    icon: z.string(),
  })),
});
export type WeatherDataOutput = z.infer<typeof WeatherDataOutputSchema>;

// This tool will fetch the data from the API.
const getWeatherDataTool = ai.defineTool(
  {
    name: 'getWeatherData',
    description: 'Fetches weather data for a given location',
    inputSchema: WeatherDataInputSchema,
    outputSchema: WeatherDataOutputSchema,
  },
  async ({ location }) => {
    const apiKey = process.env.WEATHER_API_KEY;
    if (!apiKey) {
      throw new Error('WEATHER_API_KEY is not defined in environment variables.');
    }
    
    const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=1&appid=${apiKey}`;
    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) {
        if (geoResponse.status === 401) {
            throw new Error('Authentication failed. Please check if your WEATHER_API_KEY is correct and has been activated. New keys can take some time to become active.');
        }
        throw new Error(`Failed to fetch geocoding data: ${geoResponse.statusText}`);
    }
    const geoData = await geoResponse.json() as any[];

    if (!geoData || geoData.length === 0) {
        throw new Error(`Could not find location: ${location}. Please try a different format (e.g., "City, Country Code").`);
    }
    const { lat, lon } = geoData[0];

    const weatherUrl = `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=minutely,alerts&units=metric&appid=${apiKey}`;
    const weatherResponse = await fetch(weatherUrl);
     if (!weatherResponse.ok) {
        throw new Error(`Failed to fetch weather data: ${weatherResponse.statusText}`);
    }
    const weatherData = await weatherResponse.json() as any;

    const formatTime = (timestamp: number) => new Date(timestamp * 1000).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
    const formatDay = (timestamp: number) => new Date(timestamp * 1000).toLocaleDateString('en-US', { weekday: 'short' });

    return {
      temperature: Math.round(weatherData.current.temp),
      feels_like: Math.round(weatherData.current.feels_like),
      wind_speed: Math.round(weatherData.current.wind_speed * 3.6), // m/s to km/h
      description: weatherData.current.weather[0].main,
      icon: weatherData.current.weather[0].icon,
      hourly: weatherData.hourly.slice(0, 6).map((h: any) => ({
        time: formatTime(h.dt),
        temp: Math.round(h.temp),
        icon: h.weather[0].icon,
      })),
      daily: weatherData.daily.slice(0, 5).map((d: any) => ({
        day: formatDay(d.dt),
        high: Math.round(d.temp.max),
        low: Math.round(d.temp.min),
        icon: d.weather[0].icon,
      })),
    };
  }
);


const getWeatherDataFlow = ai.defineFlow(
  {
    name: 'getWeatherDataFlow',
    inputSchema: WeatherDataInputSchema,
    outputSchema: WeatherDataOutputSchema,
  },
  async (input) => {
     return await getWeatherDataTool(input);
  }
);

// This is the exported function that the client-side code will call.
export async function getWeatherData(input: WeatherDataInput): Promise<WeatherDataOutput> {
  return getWeatherDataFlow(input);
}

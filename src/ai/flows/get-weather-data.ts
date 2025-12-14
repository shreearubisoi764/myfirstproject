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
  icon: z.string(), // Now a URL
  hourly: z.array(z.object({
    time: z.string(),
    temp: z.number(),
    icon: z.string(), // Now a URL
  })),
  daily: z.array(z.object({
    day: z.string(),
    high: z.number(),
    low: z.number(),
    icon: z.string(), // Now a URL
  })),
});
export type WeatherDataOutput = z.infer<typeof WeatherDataOutputSchema>;

// This tool will fetch the data from the API.
const getWeatherDataTool = ai.defineTool(
  {
    name: 'getWeatherData',
    description: 'Fetches weather data for a given location from WeatherAPI.com',
    inputSchema: WeatherDataInputSchema,
    outputSchema: WeatherDataOutputSchema,
  },
  async ({ location }) => {
    const apiKey = process.env.WEATHERAPI_COM_KEY;
    if (!apiKey) {
      throw new Error('WEATHERAPI_COM_KEY is not defined in environment variables.');
    }
    
    const weatherUrl = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${location}&days=5&aqi=no&alerts=no`;
    
    const weatherResponse = await fetch(weatherUrl);
    
    const weatherData = await weatherResponse.json() as any;

    if (!weatherResponse.ok) {
        if (weatherResponse.status === 401) {
            throw new Error('Authentication failed. Please check if your WEATHERAPI_COM_KEY is correct and has been activated.');
        }
        if (weatherData.error) {
            throw new Error(`Failed to fetch weather data: ${weatherData.error.message}`);
        }
        throw new Error(`Failed to fetch weather data: ${weatherResponse.statusText}`);
    }

    const formatTime = (timeEpoch: number) => new Date(timeEpoch * 1000).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
    const formatDay = (date: string) => new Date(date).toLocaleDateString('en-US', { weekday: 'short' });

    return {
      temperature: Math.round(weatherData.current.temp_c),
      feels_like: Math.round(weatherData.current.feelslike_c),
      wind_speed: Math.round(weatherData.current.wind_kph),
      description: weatherData.current.condition.text,
      icon: `https:${weatherData.current.condition.icon}`,
      hourly: weatherData.forecast.forecastday[0].hour
        .filter((h: any) => new Date(h.time_epoch * 1000) > new Date()) // Only future hours
        .slice(0, 6)
        .map((h: any) => ({
          time: formatTime(h.time_epoch),
          temp: Math.round(h.temp_c),
          icon: `https:${h.condition.icon}`,
      })),
      daily: weatherData.forecast.forecastday.map((d: any) => ({
        day: formatDay(d.date),
        high: Math.round(d.day.maxtemp_c),
        low: Math.round(d.day.mintemp_c),
        icon: `https:${d.day.condition.icon}`,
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

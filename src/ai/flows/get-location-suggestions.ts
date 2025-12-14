'use server';
/**
 * @fileOverview A flow to fetch location suggestions from WeatherAPI.com.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import fetch from 'node-fetch';

const LocationSuggestionsInputSchema = z.object({
  query: z.string().describe('The partial location to search for.'),
});
export type LocationSuggestionsInput = z.infer<typeof LocationSuggestionsInputSchema>;

const LocationSuggestionSchema = z.object({
    id: z.number(),
    name: z.string(),
    region: z.string(),
    country: z.string(),
});
export type LocationSuggestion = z.infer<typeof LocationSuggestionSchema>;

const LocationSuggestionsOutputSchema = z.object({
  suggestions: z.array(LocationSuggestionSchema),
});
export type LocationSuggestionsOutput = z.infer<typeof LocationSuggestionsOutputSchema>;

const getLocationSuggestionsTool = ai.defineTool(
  {
    name: 'getLocationSuggestions',
    description: 'Fetches location suggestions for a given query from WeatherAPI.com',
    inputSchema: LocationSuggestionsInputSchema,
    outputSchema: LocationSuggestionsOutputSchema,
  },
  async ({ query }) => {
    const apiKey = process.env.WEATHERAPI_COM_KEY;
    if (!apiKey) {
      throw new Error('WEATHERAPI_COM_KEY is not defined in environment variables.');
    }

    const searchUrl = `https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${query}`;

    const response = await fetch(searchUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch location suggestions: ${response.statusText}`);
    }

    const data = await response.json() as any[];

    return {
      suggestions: data.map(item => ({
        id: item.id,
        name: item.name,
        region: item.region,
        country: item.country,
      })),
    };
  }
);

const getLocationSuggestionsFlow = ai.defineFlow(
  {
    name: 'getLocationSuggestionsFlow',
    inputSchema: LocationSuggestionsInputSchema,
    outputSchema: LocationSuggestionsOutputSchema,
  },
  async (input) => {
    return await getLocationSuggestionsTool(input);
  }
);

export async function getLocationSuggestions(input: LocationSuggestionsInput): Promise<LocationSuggestionsOutput> {
  return getLocationSuggestionsFlow(input);
}

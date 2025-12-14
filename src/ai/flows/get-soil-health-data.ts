'use server';
/**
 * @fileOverview An AI agent that generates plausible soil health data for a given location.
 *
 * - getSoilHealthData - A function that handles the soil health data generation process.
 * - SoilHealthInput - The input type for the getSoilHealthData function.
 * - SoilHealthOutput - The return type for the getSoilHealthData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SoilHealthInputSchema = z.object({
  location: z.string().describe('The location (e.g., "Pune, India") to generate soil data for.'),
});
export type SoilHealthInput = z.infer<typeof SoilHealthInputSchema>;

const SoilHealthOutputSchema = z.object({
  ph: z.number().min(0).max(14).describe('A plausible soil pH level for the location (0-14).'),
  moisture: z.number().min(0).max(100).describe('A plausible soil moisture percentage for the location (0-100).'),
  nitrogen: z.number().min(0).max(300).describe('A plausible soil nitrogen level for the location in kg/ha (0-300).'),
  phosphorus: z.number().min(0).max(150).describe('A plausible soil phosphorus level for the location in kg/ha (0-150).'),
  potassium: z.number().min(0).max(250).describe('A plausible soil potassium level for the location in kg/ha (0-250).'),
});
export type SoilHealthOutput = z.infer<typeof SoilHealthOutputSchema>;


export async function getSoilHealthData(input: SoilHealthInput): Promise<SoilHealthOutput> {
  return getSoilHealthDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getSoilHealthDataPrompt',
  input: {schema: SoilHealthInputSchema},
  output: {schema: SoilHealthOutputSchema},
  prompt: `You are a soil science expert. Based on the general agricultural conditions for the location of "{{location}}", generate a set of plausible soil health metrics.
  
  Provide realistic values for:
  - pH (between 0 and 14)
  - Moisture (as a percentage, 0-100)
  - Nitrogen (in kg/ha, e.g., 50-200)
  - Phosphorus (in kg/ha, e.g., 20-100)
  - Potassium (in kg/ha, e.g., 100-250)
  
  Return the data as a JSON object.`,
});

const getSoilHealthDataFlow = ai.defineFlow(
  {
    name: 'getSoilHealthDataFlow',
    inputSchema: SoilHealthInputSchema,
    outputSchema: SoilHealthOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

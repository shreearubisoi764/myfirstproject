'use server';
/**
 * @fileOverview An AI agent that generates a plausible crop health timeline for a given location.
 *
 * - getCropHealthTimeline - A function that handles the crop health timeline generation process.
 * - CropHealthTimelineInput - The input type for the getCropHealthTimeline function.
 * - CropHealthTimelineOutput - The return type for the getCropHealthTimeline function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CropHealthTimelineInputSchema = z.object({
  location: z.string().describe('The location (e.g., "Pune, India") to generate the timeline for.'),
});
export type CropHealthTimelineInput = z.infer<typeof CropHealthTimelineInputSchema>;

const TimelineEventSchema = z.object({
    date: z.string().describe("A plausible date for the event, within the current year. E.g., 'June 1'"),
    event: z.string().describe("The name of the event (e.g., 'Sowing', 'Fertilizer Application')."),
    icon: z.string().emoji().describe("An emoji representing the event."),
    description: z.string().describe("A brief description of the event."),
});

const CropHealthTimelineOutputSchema = z.object({
    cropName: z.string().describe("The name of a common crop suitable for the given location."),
    timeline: z.array(TimelineEventSchema).length(4).describe("A list of 4 timeline events, in chronological order.")
});
export type CropHealthTimelineOutput = z.infer<typeof CropHealthTimelineOutputSchema>;


export async function getCropHealthTimeline(input: CropHealthTimelineInput): Promise<CropHealthTimelineOutput> {
  return getCropHealthTimelineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getCropHealthTimelinePrompt',
  input: {schema: CropHealthTimelineInputSchema},
  output: {schema: CropHealthTimelineOutputSchema},
  prompt: `You are an agricultural expert. Based on the location of "{{location}}", choose a common crop that is suitable for that region.
  
  Then, create a plausible timeline of 4 key events for growing this crop during the current year. The events should be in chronological order.
  
  For each event, provide:
  - A plausible date string (e.g., "July 15").
  - The name of the event (e.g., "Sowing", "Pesticide Application", "Harvest").
  - A relevant emoji icon for the event.
  - A short, one-sentence description of the event.
  
  Return the crop name and the timeline of 4 events.`,
});

const getCropHealthTimelineFlow = ai.defineFlow(
  {
    name: 'getCropHealthTimelineFlow',
    inputSchema: CropHealthTimelineInputSchema,
    outputSchema: CropHealthTimelineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

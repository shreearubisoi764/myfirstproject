'use server';
/**
 * @fileOverview An AI chatbot to assist users in expert chats by answering queries,
 * summarizing key points, and providing relevant information.
 *
 * - assistExpertChatWithAIChatbot - A function that handles the chatbot assistance process.
 * - AssistExpertChatInput - The input type for the assistExpertChat function.
 * - AssistExpertChatOutput - The return type for the assistExpertChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssistExpertChatInputSchema = z.object({
  query: z.string().describe('The user query or message in the expert chat.'),
  chatHistory: z.string().describe('The history of the chat between the user and the expert.'),
});
export type AssistExpertChatInput = z.infer<typeof AssistExpertChatInputSchema>;

const AssistExpertChatOutputSchema = z.object({
  response: z.string().describe('The AI chatbot response to the user query, summarizing key points, and providing relevant information.'),
});
export type AssistExpertChatOutput = z.infer<typeof AssistExpertChatOutputSchema>;

export async function assistExpertChatWithAIChatbot(input: AssistExpertChatInput): Promise<AssistExpertChatOutput> {
  return assistExpertChatWithAIChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assistExpertChatPrompt',
  input: {schema: AssistExpertChatInputSchema},
  output: {schema: AssistExpertChatOutputSchema},
  prompt: `You are an AI chatbot assisting a user in a chat with an agricultural expert.
  Your role is to answer instant queries, summarize key points from the chat history, and provide relevant information to help the user quickly resolve common issues or be pointed in the right direction.

  User Query: {{{query}}}
  Chat History: {{{chatHistory}}}

  Provide a concise and helpful response based on the user query and the chat history. Focus on actionable advice and relevant information.`,
});

const assistExpertChatWithAIChatbotFlow = ai.defineFlow(
  {
    name: 'assistExpertChatWithAIChatbotFlow',
    inputSchema: AssistExpertChatInputSchema,
    outputSchema: AssistExpertChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

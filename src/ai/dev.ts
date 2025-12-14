import { config } from 'dotenv';
config({ path: '.env.local' });

import '@/ai/flows/assist-expert-chat-with-ai-chatbot.ts';
import '@/ai/flows/ai-diagnose-crop-disease.ts';
import '@/ai/flows/get-weather-data.ts';

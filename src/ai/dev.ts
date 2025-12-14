'use server';
import { config } from 'dotenv';

// Load variables from .env.local first (higher priority)
config({ path: '.env.local' });

// Load variables from .env (lower priority, won't overwrite .env.local)
config({ path: '.env' });

import '@/ai/flows/assist-expert-chat-with-ai-chatbot.ts';
import '@/ai/flows/ai-diagnose-crop-disease.ts';
import '@/ai/flows/get-weather-data.ts';
import '@/ai/flows/get-location-suggestions.ts';
import '@/ai/flows/get-soil-health-data.ts';
import '@/ai/flows/get-crop-health-timeline.ts';

import { config } from 'dotenv';
config();

import '@/ai/flows/synthesize-speech.ts';
import '@/ai/flows/transcribe-speech.ts';
import '@/ai/flows/generate-response.ts';
import '@/ai/flows/transcribe-audio-locally.ts';

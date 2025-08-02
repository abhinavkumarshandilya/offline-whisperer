'use server';

/**
 * @fileOverview A TTS AI agent that synthesizes speech from text.
 *
 * - synthesizeSpeech - A function that handles the text-to-speech process.
 * - SynthesizeSpeechInput - The input type for the synthesizeSpeech function.
 * - SynthesizeSpeechOutput - The return type for the synthesizeSpeech function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import fs from 'fs/promises';
import path from 'path';

const SynthesizeSpeechInputSchema = z.object({
  text: z.string().describe('The text to synthesize into speech.'),
});
export type SynthesizeSpeechInput = z.infer<typeof SynthesizeSpeechInputSchema>;

const SynthesizeSpeechOutputSchema = z.object({
  audioDataUri: z.string().describe('The audio data URI of the synthesized speech in WAV format.'),
});
export type SynthesizeSpeechOutput = z.infer<typeof SynthesizeSpeechOutputSchema>;

export async function synthesizeSpeech(input: SynthesizeSpeechInput): Promise<SynthesizeSpeechOutput> {
  return synthesizeSpeechFlow(input);
}

// This is a placeholder flow that returns a pre-recorded audio file.
// In a real application, this would call a TTS service.
const synthesizeSpeechFlow = ai.defineFlow(
  {
    name: 'synthesizeSpeechFlow',
    inputSchema: SynthesizeSpeechInputSchema,
    outputSchema: SynthesizeSpeechOutputSchema,
  },
  async (input) => {
    console.log('Simulating speech synthesis.');
    try {
      // Note: This file path is relative to the project root
      const audioFilePath = path.join(process.cwd(), 'public', 'mock_audio.wav');
      const audioBuffer = await fs.readFile(audioFilePath);
      const audioDataUri = `data:audio/wav;base64,${audioBuffer.toString('base64')}`;
      return {
        audioDataUri,
      };
    } catch (error) {
       console.error("Error reading mock audio file:", error);
       // Fallback to an empty data URI if the file is missing
       return { audioDataUri: 'data:audio/wav;base64,' };
    }
  }
);

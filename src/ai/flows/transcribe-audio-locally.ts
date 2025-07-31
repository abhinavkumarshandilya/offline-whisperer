'use server';
/**
 * @fileOverview A flow to transcribe speech locally. This is a placeholder
 * for a real local transcription implementation using a model like Whisper WASM.
 *
 * - transcribeAudioLocally - A function that handles the speech transcription process.
 * - TranscribeAudioLocallyInput - The input type for the transcribeAudioLocally function.
 * - TranscribeAudioLocallyOutput - The return type for the transcribeAudioLocally function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranscribeAudioLocallyInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "Audio data as a data URI. This is not actually used by the flow, as it's a simulation."
    ),
});
export type TranscribeAudioLocallyInput = z.infer<typeof TranscribeAudioLocallyInputSchema>;

const TranscribeAudioLocallyOutputSchema = z.object({
  transcription: z.string().describe('The transcribed text from the audio.'),
});
export type TranscribeAudioLocallyOutput = z.infer<typeof TranscribeAudioLocallyOutputSchema>;

export async function transcribeAudioLocally(
  input: TranscribeAudioLocallyInput
): Promise<TranscribeAudioLocallyOutput> {
  return transcribeAudioLocallyFlow(input);
}

// This is a placeholder flow that returns a fixed string.
// In a real application, this would process the audioDataUri using a
// local speech-to-text engine.
const transcribeAudioLocallyFlow = ai.defineFlow(
  {
    name: 'transcribeAudioLocallyFlow',
    inputSchema: TranscribeAudioLocallyInputSchema,
    outputSchema: TranscribeAudioLocallyOutputSchema,
  },
  async (input) => {
    console.log('Simulating local audio transcription.');
    return {
      transcription: 'This is a test transcription from the local flow.',
    };
  }
);

'use server';
/**
 * @fileOverview An AI agent that summarizes recent sermons.
 *
 * - summarizeSermon - A function that handles the sermon summarization process.
 * - SummarizeSermonInput - The input type for the summarizeSermon function.
 * - SummarizeSermonOutput - The return type for the summarizeSermon function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeSermonInputSchema = z.object({
  sermonText: z
    .string()
    .describe('The text of the sermon to be summarized.'),
});
export type SummarizeSermonInput = z.infer<typeof SummarizeSermonInputSchema>;

const SummarizeSermonOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the sermon.'),
});
export type SummarizeSermonOutput = z.infer<typeof SummarizeSermonOutputSchema>;

export async function summarizeSermon(input: SummarizeSermonInput): Promise<SummarizeSermonOutput> {
  return summarizeSermonFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeSermonPrompt',
  input: {schema: SummarizeSermonInputSchema},
  output: {schema: SummarizeSermonOutputSchema},
  prompt: `You are an expert summarizer of religious sermons. Your goal is to provide a concise and informative summary of the sermon's key messages and themes.

Sermon Text: {{{sermonText}}}

Summary:`, //The output here will be the summary itself
});

const summarizeSermonFlow = ai.defineFlow(
  {
    name: 'summarizeSermonFlow',
    inputSchema: SummarizeSermonInputSchema,
    outputSchema: SummarizeSermonOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

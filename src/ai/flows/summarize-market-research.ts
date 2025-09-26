// Summarize Market Research Flow
'use server';
/**
 * @fileOverview Summarizes market research from URLs or text.
 *
 * - summarizeMarketResearch - A function that summarizes market research.
 * - SummarizeMarketResearchInput - The input type for the summarizeMarketResearch function.
 * - SummarizeMarketResearchOutput - The return type for the summarizeMarketResearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeMarketResearchInputSchema = z.object({
  content: z.string().describe('URLs or text to summarize for market research.'),
});
export type SummarizeMarketResearchInput = z.infer<
  typeof SummarizeMarketResearchInputSchema
>;

const SummarizeMarketResearchOutputSchema = z.object({
  summary: z.string().describe('A concise summary of key market trends and competitive insights.'),
});
export type SummarizeMarketResearchOutput = z.infer<
  typeof SummarizeMarketResearchOutputSchema
>;

export async function summarizeMarketResearch(
  input: SummarizeMarketResearchInput
): Promise<SummarizeMarketResearchOutput> {
  return summarizeMarketResearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeMarketResearchPrompt',
  input: {schema: SummarizeMarketResearchInputSchema},
  output: {schema: SummarizeMarketResearchOutputSchema},
  prompt: `You are an expert market research analyst. Please provide a concise summary of key market trends and competitive insights from the following content:\n\nContent: {{{content}}}`,
});

const summarizeMarketResearchFlow = ai.defineFlow(
  {
    name: 'summarizeMarketResearchFlow',
    inputSchema: SummarizeMarketResearchInputSchema,
    outputSchema: SummarizeMarketResearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

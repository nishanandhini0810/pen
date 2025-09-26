'use server';
/**
 * @fileOverview Brainstorming Assistant for generating new business ideas based on user interests and market trends.
 *
 * - generateBusinessIdeas - A function that generates business ideas.
 * - GenerateBusinessIdeasInput - The input type for the generateBusinessIdeas function.
 * - GenerateBusinessIdeasOutput - The return type for the generateBusinessIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBusinessIdeasInputSchema = z.object({
  interests: z
    .string()
    .describe('Your interests, separated by commas (e.g., technology, sustainability, travel).'),
  marketTrends: z
    .string()
    .describe('Current market trends you are interested in, separated by commas (e.g., AI, remote work, e-commerce).'),
});
export type GenerateBusinessIdeasInput = z.infer<typeof GenerateBusinessIdeasInputSchema>;

const GenerateBusinessIdeasOutputSchema = z.object({
  ideas: z.array(z.string()).describe('A list of business ideas based on the provided interests and market trends.'),
});
export type GenerateBusinessIdeasOutput = z.infer<typeof GenerateBusinessIdeasOutputSchema>;

export async function generateBusinessIdeas(input: GenerateBusinessIdeasInput): Promise<GenerateBusinessIdeasOutput> {
  return generateBusinessIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBusinessIdeasPrompt',
  input: {schema: GenerateBusinessIdeasInputSchema},
  output: {schema: GenerateBusinessIdeasOutputSchema},
  prompt: `You are a business idea generator. Given the following information, generate a list of potential business ideas.

User Interests: {{{interests}}}
Market Trends: {{{marketTrends}}}

Business Ideas (list):
`,
});

const generateBusinessIdeasFlow = ai.defineFlow(
  {
    name: 'generateBusinessIdeasFlow',
    inputSchema: GenerateBusinessIdeasInputSchema,
    outputSchema: GenerateBusinessIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

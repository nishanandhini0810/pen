'use server';

/**
 * @fileOverview Refines a business idea using GenAI by generating names, taglines, and identifying potential target markets.
 *
 * - refineBusinessIdea - A function that refines the business idea.
 * - RefineBusinessIdeaInput - The input type for the refineBusinessIdea function.
 * - RefineBusinessIdeaOutput - The return type for the refineBusinessIdea function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineBusinessIdeaInputSchema = z.object({
  businessIdea: z
    .string()
    .describe('The initial business idea to be refined.'),
});
export type RefineBusinessIdeaInput = z.infer<typeof RefineBusinessIdeaInputSchema>;

const RefineBusinessIdeaOutputSchema = z.object({
  generatedName: z.string().describe('A creative name for the business.'),
  generatedTagline: z.string().describe('A catchy tagline for the business.'),
  potentialTargetMarket: z
    .string()
    .describe('A description of the potential target market.'),
});
export type RefineBusinessIdeaOutput = z.infer<typeof RefineBusinessIdeaOutputSchema>;

export async function refineBusinessIdea(input: RefineBusinessIdeaInput): Promise<RefineBusinessIdeaOutput> {
  return refineBusinessIdeaFlow(input);
}

const refineBusinessIdeaPrompt = ai.definePrompt({
  name: 'refineBusinessIdeaPrompt',
  input: {schema: RefineBusinessIdeaInputSchema},
  output: {schema: RefineBusinessIdeaOutputSchema},
  prompt: `You are a creative business consultant. Given a business idea, you will generate a name, a tagline, and describe a potential target market for the business.

Business Idea: {{{businessIdea}}}

Respond using clear steps and bullet points. Suggest low-cost or free tools and strategies suitable for a startup.

Output:
Name: [Generated Business Name]
Tagline: [Generated Tagline]
Target Market: [Description of Potential Target Market]`,
});

const refineBusinessIdeaFlow = ai.defineFlow(
  {
    name: 'refineBusinessIdeaFlow',
    inputSchema: RefineBusinessIdeaInputSchema,
    outputSchema: RefineBusinessIdeaOutputSchema,
  },
  async input => {
    const {output} = await refineBusinessIdeaPrompt(input);
    return output!;
  }
);

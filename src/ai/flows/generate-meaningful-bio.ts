'use server';

/**
 * @fileOverview Generates a meaningful biography for a memorial based on tags.
 *
 * - generateMeaningfulBio - A function that generates the biography.
 * - GenerateMeaningfulBioInput - The input type for the generateMeaningfulBio function.
 * - GenerateMeaningfulBioOutput - The return type for the generateMeaningfulBio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMeaningfulBioInputSchema = z.object({
  tags: z.array(z.string()).describe('An array of tags associated with the memorial.'),
});

export type GenerateMeaningfulBioInput = z.infer<typeof GenerateMeaningfulBioInputSchema>;

const GenerateMeaningfulBioOutputSchema = z.object({
  biography: z.string().describe('A meaningful biography generated based on the provided tags.'),
});

export type GenerateMeaningfulBioOutput = z.infer<typeof GenerateMeaningfulBioOutputSchema>;

export async function generateMeaningfulBio(input: GenerateMeaningfulBioInput): Promise<GenerateMeaningfulBioOutput> {
  return generateMeaningfulBioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMeaningfulBioPrompt',
  input: {schema: GenerateMeaningfulBioInputSchema},
  output: {schema: GenerateMeaningfulBioOutputSchema},
  prompt: `You are a biographer specializing in writing meaningful biographies for memorials.

  Based on the following tags, generate a biography that captures the essence of the deceased.

  Tags:
  {{#each tags}}
  - {{{this}}}
  {{/each}}
  `,
});

const generateMeaningfulBioFlow = ai.defineFlow(
  {
    name: 'generateMeaningfulBioFlow',
    inputSchema: GenerateMeaningfulBioInputSchema,
    outputSchema: GenerateMeaningfulBioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

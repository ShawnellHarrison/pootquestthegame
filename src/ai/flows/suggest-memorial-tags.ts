'use server';

/**
 * @fileOverview A flow for suggesting relevant tags for a memorial.
 *
 * - suggestMemorialTags - A function that suggests tags for a memorial.
 * - SuggestMemorialTagsInput - The input type for the suggestMemorialTags function.
 * - SuggestMemorialTagsOutput - The return type for the suggestMemorialTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMemorialTagsInputSchema = z.object({
  name: z.string().describe('The name of the memorialized person.'),
  bio: z.string().describe('The biography of the memorialized person.'),
  dates: z.string().describe('The dates of birth and death of the memorialized person.'),
  photoDataUri: z
    .string()
    .describe(
      "A photo of the memorialized person, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    )
    .optional(),
});
export type SuggestMemorialTagsInput = z.infer<typeof SuggestMemorialTagsInputSchema>;

const SuggestMemorialTagsOutputSchema = z.object({
  tags: z.array(z.string()).describe('An array of suggested tags for the memorial.'),
});
export type SuggestMemorialTagsOutput = z.infer<typeof SuggestMemorialTagsOutputSchema>;

export async function suggestMemorialTags(input: SuggestMemorialTagsInput): Promise<SuggestMemorialTagsOutput> {
  return suggestMemorialTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMemorialTagsPrompt',
  input: {schema: SuggestMemorialTagsInputSchema},
  output: {schema: SuggestMemorialTagsOutputSchema},
  prompt: `You are an expert in memorial categorization. Based on the information provided, suggest relevant tags for the memorial.

Name: {{{name}}}
Bio: {{{bio}}}
Dates: {{{dates}}}
{{#if photoDataUri}}
Photo: {{media url=photoDataUri}}
{{/if}}

Suggest at least 5 tags.`,
});

const suggestMemorialTagsFlow = ai.defineFlow(
  {
    name: 'suggestMemorialTagsFlow',
    inputSchema: SuggestMemorialTagsInputSchema,
    outputSchema: SuggestMemorialTagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

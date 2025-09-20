'use server';
/**
 * @fileOverview Generates alternative bus route suggestions based on real-time incidents and delays.
 *
 * - generateBusRouteSuggestions - A function that suggests alternative bus routes.
 * - GenerateBusRouteSuggestionsInput - The input type for the generateBusRouteSuggestions function.
 * - GenerateBusRouteSuggestionsOutput - The return type for the generateBusRouteSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBusRouteSuggestionsInputSchema = z.object({
  startLocation: z.string().describe('The starting location of the commuter.'),
  destination: z.string().describe('The desired destination of the commuter.'),
  currentRoute: z.string().describe('The current bus route the commuter is planning to take.'),
  incidents: z
    .array(z.string())
    .describe(
      'A list of real-time incident reports, each containing a description of the incident and its location.'
    ),
});
export type GenerateBusRouteSuggestionsInput = z.infer<
  typeof GenerateBusRouteSuggestionsInputSchema
>;

const GenerateBusRouteSuggestionsOutputSchema = z.object({
  alternativeRoutes: z
    .array(z.string())
    .describe(
      'A list of suggested alternative bus routes, each containing a description of the route.'
    ),
  reasoning: z
    .string()
    .describe(
      'Explanation of why these routes are recommended, considering reported incidents or delays.'
    ),
});
export type GenerateBusRouteSuggestionsOutput = z.infer<
  typeof GenerateBusRouteSuggestionsOutputSchema
>;

export async function generateBusRouteSuggestions(
  input: GenerateBusRouteSuggestionsInput
): Promise<GenerateBusRouteSuggestionsOutput> {
  return generateBusRouteSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBusRouteSuggestionsPrompt',
  input: {schema: GenerateBusRouteSuggestionsInputSchema},
  output: {schema: GenerateBusRouteSuggestionsOutputSchema},
  prompt: `You are a helpful assistant that suggests alternative bus routes based on real-time incident reports.

  The commuter is currently planning to travel from {{startLocation}} to {{destination}} using the route: {{currentRoute}}.

  The following incidents have been reported:
  {{#each incidents}}
  - {{this}}
  {{/each}}

  Suggest alternative bus routes that avoid these incidents and provide a brief explanation for each suggestion.
  Format the output as a JSON object with "alternativeRoutes" (an array of route descriptions) and "reasoning" (an explanation of why these routes are recommended).
  Consider low-bandwidth environments and suggest routes that are likely to be accessible even with limited connectivity.`,
});

const generateBusRouteSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateBusRouteSuggestionsFlow',
    inputSchema: GenerateBusRouteSuggestionsInputSchema,
    outputSchema: GenerateBusRouteSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

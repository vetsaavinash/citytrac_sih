'use server';

import { summarizeIncidentReports } from '@/ai/flows/summarize-incident-reports';
import {
  generateBusRouteSuggestions,
  GenerateBusRouteSuggestionsInput,
  GenerateBusRouteSuggestionsOutput,
} from '@/ai/flows/generate-bus-route-suggestions';

export async function summarizeReportsAction(
  reports: string[]
): Promise<string> {
  if (reports.length === 0) {
    return 'No reports to summarize.';
  }
  try {
    const result = await summarizeIncidentReports({ reports });
    return result.summary;
  } catch (error) {
    console.error('AI summary failed:', error);
    return 'Could not generate a summary at this time.';
  }
}

export async function suggestRoutesAction(
  input: GenerateBusRouteSuggestionsInput
): Promise<GenerateBusRouteSuggestionsOutput> {
  try {
    const result = await generateBusRouteSuggestions(input);
    return result;
  } catch (error) {
    console.error('AI route suggestion failed:', error);
    // Return a structured error response
    return {
      alternativeRoutes: [],
      reasoning:
        'Could not generate route suggestions at this time. Please try again later.',
    };
  }
}

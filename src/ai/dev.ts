import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-incident-reports.ts';
import '@/ai/flows/generate-bus-route-suggestions.ts';
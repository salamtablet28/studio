'use server';

/**
 * @fileOverview An AI agent that sorts a priority list of available train tickets.
 *
 * - aiPriorityList - A function that handles the sorting of the ticket list.
 * - AiPriorityListInput - The input type for the aiPriorityList function.
 * - AiPriorityListOutput - The return type for the aiPriorityList function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPriorityListInputSchema = z.object({
  userPreferences: z.string().describe('The user\u0027s personal preferences, including previously booked routes, preferred origin, and time.'),
  availableTickets: z.string().describe('A list of available train tickets with details such as route, date, time, and price.'),
  mostCommonRoutes: z.string().describe('The most commonly used train routes.'),
  mostCommonDates: z.string().describe('The most commonly booked dates.'),
});

export type AiPriorityListInput = z.infer<typeof AiPriorityListInputSchema>;

const RouteSchema = z.object({
    origin: z.string().describe("The starting station of the train route, e.g., 'Jakarta (GMR)'."),
    destination: z.string().describe("The ending station of the train route, e.g., 'Bandung (BD)'."),
    date: z.string().describe("The date or date range for monitoring, e.g., 'Any Weekend', 'Next 30 Days'."),
    reason: z.string().describe("The AI's justification for this route's priority, e.g., 'Previously Booked', 'Popular Route'."),
    priority: z.enum(['High', 'Medium', 'Low']).describe("The priority level assigned by the AI.")
});

const AiPriorityListOutputSchema = z.object({
  priorityList: z.array(RouteSchema).describe('A sorted list of available tickets based on user preferences and common trends.'),
});

export type AiPriorityListOutput = z.infer<typeof AiPriorityListOutputSchema>;

export async function aiPriorityList(input: AiPriorityListInput): Promise<AiPriorityListOutput> {
  return aiPriorityListFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPriorityListPrompt',
  input: {schema: AiPriorityListInputSchema},
  output: {schema: AiPriorityListOutputSchema},
  prompt: `You are an AI assistant designed to sort a list of available train tickets based on user preferences and common trends.

  Prioritize the tickets based on the following information:
  - User Preferences: {{{userPreferences}}}
  - Available Tickets: {{{availableTickets}}}
  - Most Common Routes: {{{mostCommonRoutes}}}
  - Most Common Dates: {{{mostCommonDates}}}

  Sort the available tickets, consider user preferences, and common routes/dates to create a priority list. The most relevant tickets should appear at the top of the list.

  Return the sorted priority list as a JSON array of objects.`,
});

const aiPriorityListFlow = ai.defineFlow(
  {
    name: 'aiPriorityListFlow',
    inputSchema: AiPriorityListInputSchema,
    outputSchema: AiPriorityListOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

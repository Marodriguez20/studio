'use server';

/**
 * @fileOverview This file defines a Genkit flow for the chatbot to navigate users to different pages within the MediReact app.
 *
 * - `ChatbotPageNavigationInput`: Interface for the input to the chatbot navigation flow.
 * - `ChatbotPageNavigationOutput`: Interface for the output of the chatbot navigation flow, indicating the page to navigate to.
 * - `chatbotPageNavigation`: A function that takes user input and determines the appropriate page to navigate to.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotPageNavigationInputSchema = z.object({
  query: z.string().describe('The user query to determine the navigation target.'),
});
export type ChatbotPageNavigationInput = z.infer<typeof ChatbotPageNavigationInputSchema>;

const ChatbotPageNavigationOutputSchema = z.object({
  page: z.string().describe('The page to navigate to based on the user query.  Must be one of: PatientDashboard, DoctorDashboard, AppointmentForm, MedicalReport, HomePage.'),
  reason: z.string().describe('The reason why the chatbot is redirecting the user to the specified page')
});
export type ChatbotPageNavigationOutput = z.infer<typeof ChatbotPageNavigationOutputSchema>;

export async function chatbotPageNavigation(input: ChatbotPageNavigationInput): Promise<ChatbotPageNavigationOutput> {
  return chatbotPageNavigationFlow(input);
}

const chatbotPageNavigationPrompt = ai.definePrompt({
  name: 'chatbotPageNavigationPrompt',
  input: {schema: ChatbotPageNavigationInputSchema},
  output: {schema: ChatbotPageNavigationOutputSchema},
  prompt: `You are a navigation expert for the MediReact application.  A user has provided the following query:

  {{query}}

  Determine the most appropriate page for the user to navigate to. The options are PatientDashboard, DoctorDashboard, AppointmentForm, MedicalReport, and HomePage. Provide a brief reason for your choice.  Respond in JSON format.
`,
});

const chatbotPageNavigationFlow = ai.defineFlow(
  {
    name: 'chatbotPageNavigationFlow',
    inputSchema: ChatbotPageNavigationInputSchema,
    outputSchema: ChatbotPageNavigationOutputSchema,
  },
  async input => {
    const {output} = await chatbotPageNavigationPrompt(input);
    return output!;
  }
);

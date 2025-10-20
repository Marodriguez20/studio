'use server';

/**
 * @fileOverview This file defines a Genkit flow for a chatbot to assist patients with booking appointments.
 *
 * The flow takes a user query as input and determines whether to answer the question directly or redirect the user to the appointment booking page.
 *
 * @interface ChatbotAppointmentAssistanceInput - The input schema for the chatbot appointment assistance flow.
 * @interface ChatbotAppointmentAssistanceOutput - The output schema for the chatbot appointment assistance flow.
 * @function chatbotAppointmentAssistance - The main function to call the chatbot appointment assistance flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotAppointmentAssistanceInputSchema = z.object({
  query: z.string().describe('The user query or question.'),
});

export type ChatbotAppointmentAssistanceInput = z.infer<
  typeof ChatbotAppointmentAssistanceInputSchema
>;

const ChatbotAppointmentAssistanceOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user query.'),
  redirect: z.boolean().describe(
    'Whether the chatbot should redirect the user to the appointment booking page.'
  ),
});

export type ChatbotAppointmentAssistanceOutput = z.infer<
  typeof ChatbotAppointmentAssistanceOutputSchema
>;

export async function chatbotAppointmentAssistance(
  input: ChatbotAppointmentAssistanceInput
): Promise<ChatbotAppointmentAssistanceOutput> {
  return chatbotAppointmentAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotAppointmentAssistancePrompt',
  input: {schema: ChatbotAppointmentAssistanceInputSchema},
  output: {schema: ChatbotAppointmentAssistanceOutputSchema},
  prompt: `You are a chatbot assistant for a medical clinic. Your primary goal is to help patients book appointments efficiently.

  If the user's query is directly related to scheduling, booking, rescheduling, or canceling appointments, set "redirect" to true and provide a concise message guiding them to the appointment booking page.
  If the user has a question that you can answer regarding the clinic, such as doctors, hours, or location, then set "redirect" to false and answer it.

  Here's the user's query: {{{query}}}

  Respond in a friendly and helpful tone.
  Always respond using JSON format. Do not include any markdown formatting in the JSON output.
  `,
});

const chatbotAppointmentAssistanceFlow = ai.defineFlow(
  {
    name: 'chatbotAppointmentAssistanceFlow',
    inputSchema: ChatbotAppointmentAssistanceInputSchema,
    outputSchema: ChatbotAppointmentAssistanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

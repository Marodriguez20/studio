'use server';

/**
 * @fileOverview A chatbot flow that answers frequently asked questions about MediReact.
 *
 * - chatbotAnswersFAQs - A function that handles the chatbot answering FAQs.
 * - ChatbotAnswersFAQsInput - The input type for the chatbotAnswersFAQs function.
 * - ChatbotAnswersFAQsOutput - The return type for the chatbotAnswersFAQs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotAnswersFAQsInputSchema = z.object({
  question: z.string().describe('The question asked by the user.'),
});


const ChatbotAnswersFAQsOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});


export async function chatbotAnswersFAQs(input) {
  return chatbotAnswersFAQsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotAnswersFAQsPrompt',
  input: {schema: ChatbotAnswersFAQsInputSchema},
  output: {schema: ChatbotAnswersFAQsOutputSchema},
  prompt: `You are a chatbot that answers frequently asked questions about MediReact.

  Question: {{{question}}}

  Answer:`, // Keep it basic for now
});

const chatbotAnswersFAQsFlow = ai.defineFlow(
  {
    name: 'chatbotAnswersFAQsFlow',
    inputSchema: ChatbotAnswersFAQsInputSchema,
    outputSchema: ChatbotAnswersFAQsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output;
  }
);

'use server';

import { chatbotPageNavigation } from '@/ai/flows/chatbot-page-navigation';
import { chatbotAnswersFAQs } from '@/ai/flows/chatbot-answers-faqs';
import { chatbotAppointmentAssistance } from '@/ai/flows/chatbot-appointment-assistance';


// This action orchestrates the different AI flows.
export async function chatbotAction(input) {
    try {
        // 1. Check for navigation intent first.
        const navInput = { query: input.query };
        const navResult = await chatbotPageNavigation(navInput);

        if (navResult.page && navResult.page !== 'HomePage') {
            // Check if user is allowed to navigate to the page
            if (navResult.page.includes('Dashboard') && !input.user) {
                // If trying to go to dashboard but not logged in, ask a question instead
            } else {
                 return {
                    page: navResult.page,
                    reason: navResult.reason,
                };
            }
        }

        // 2. If no clear navigation, check for appointment-related queries.
        const appointmentInput = { query: input.query };
        const appointmentResult = await chatbotAppointmentAssistance(appointmentInput);
        if (appointmentResult.redirect) {
            return {
                page: 'AppointmentForm',
                reason: appointmentResult.response,
            };
        }
        
        // If it's a question, it might have been answered here
        if (!appointmentResult.redirect && appointmentResult.response) {
            // A simple heuristic to check if it's an answer or just a conversational filler
            if (appointmentResult.response.length > 20 && !appointmentResult.response.toLowerCase().includes("how can i help")) {
                 return { answer: appointmentResult.response };
            }
        }
        

        // 3. If none of the above, treat it as a general FAQ.
        const faqInput = { question: input.query };
        const faqResult = await chatbotAnswersFAQs(faqInput);
        
        return { answer: faqResult.answer };

    } catch (error) {
        console.error('Error in chatbotAction:', error);
        return { answer: "Lo siento, pero estoy teniendo problemas para conectarme a mi cerebro en este momento. Por favor, inténtalo de nuevo en un momento." };
    }
}

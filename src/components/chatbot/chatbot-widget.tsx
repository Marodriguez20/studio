'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, Loader2, Send, User, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { chatbotAction } from '@/app/chatbot-actions';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';

type Message = {
  id: number;
  type: 'user' | 'bot';
  text: string;
};

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, type: 'bot', text: "¡Hola! Soy MediBot. ¿Cómo puedo ayudarte hoy? Puedes hacerme preguntas o pedirme que te ayude a navegar por el sitio." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);
  
  const handleToggle = () => setIsOpen(prev => !prev);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: Date.now(), type: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatbotAction({ query: input, user });

      if (response.page && response.page !== 'HomePage') {
        const botMessage: Message = { id: Date.now() + 1, type: 'bot', text: response.reason ?? `Redirigiendo a la página ${response.page}.` };
        setMessages(prev => [...prev, botMessage]);
        
        // Let user see the message before redirecting
        setTimeout(() => {
            const pageMap: Record<string, string> = {
                PatientDashboard: '/patient/dashboard',
                DoctorDashboard: '/doctor/dashboard',
                AppointmentForm: '/book-appointment',
                MedicalReport: '/doctor/dashboard', // Assuming part of doctor dashboard
            };
            const path = pageMap[response.page];
            if (path) router.push(path);
        }, 1500);

      } else {
        const botMessage: Message = { id: Date.now() + 1, type: 'bot', text: response.answer ?? "No estoy seguro de cómo responder a eso." };
        setMessages(prev => [...prev, botMessage]);
      }

    } catch (error) {
      const errorMessage: Message = { id: Date.now() + 1, type: 'bot', text: 'Lo siento, he encontrado un error. Por favor, inténtalo de nuevo.' };
      setMessages(prev => [...prev, errorMessage]);
      console.error("Chatbot error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className={cn("fixed bottom-4 right-4 z-50 transition-transform duration-300 ease-in-out", isOpen ? "translate-x-[200%]" : "translate-x-0")}>
        <Button size="icon" className="rounded-full h-16 w-16 bg-accent shadow-lg" onClick={handleToggle}>
          <Bot className="h-8 w-8 text-accent-foreground" />
          <span className="sr-only">Abrir Chat</span>
        </Button>
      </div>

      <div className={cn("fixed bottom-4 right-4 z-50 w-full max-w-sm transition-transform duration-300 ease-in-out", !isOpen ? "translate-x-[200%]" : "translate-x-0")}>
        <Card className="flex flex-col h-[600px] shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-full">
                <Bot className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <CardTitle className="font-headline">MediBot</CardTitle>
                <CardDescription>Asistente de IA</CardDescription>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={handleToggle}>
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          <CardContent className="flex-grow p-0">
            <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex items-end gap-2",
                      message.type === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {message.type === 'bot' && <AvatarIcon><Bot className="h-5 w-5"/></AvatarIcon>}
                    <div
                      className={cn(
                        'max-w-[80%] rounded-lg px-4 py-2 text-sm',
                        message.type === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      )}
                    >
                      {message.text}
                    </div>
                    {message.type === 'user' && <AvatarIcon><User className="h-5 w-5"/></AvatarIcon>}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-end gap-2 justify-start">
                     <AvatarIcon><Bot className="h-5 w-5"/></AvatarIcon>
                     <div className="bg-muted rounded-lg px-4 py-3">
                        <Loader2 className="h-5 w-5 animate-spin" />
                     </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter>
            <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribe un mensaje..."
                disabled={isLoading}
              />
              <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                <Send className="h-4 w-4" />
                <span className="sr-only">Enviar</span>
              </Button>
            </form>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}

function AvatarIcon({ children }: { children: React.ReactNode }) {
    return <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground flex-shrink-0">{children}</div>
}

'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { bookAppointment, type AppointmentState } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Loader2 } from 'lucide-react';
import type { Doctor } from '@/lib/definitions';
import { Calendar } from '../ui/calendar';
import { useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '@/lib/utils';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Confirmar Reserva
    </Button>
  );
}

const availableTimes = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM"
];

export function AppointmentForm({ doctors }: { doctors: Doctor[] }) {
  const initialState: AppointmentState = { message: null, success: false };
  const [state, dispatch] = useActionState(bookAppointment, initialState);
  const [date, setDate] = useState<Date | undefined>();

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Reservar una Cita</CardTitle>
        <CardDescription>Complete los detalles a continuación para programar su visita.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={dispatch} className="grid gap-6">
          <div className="grid gap-2">
            <Label htmlFor="doctor">Médico</Label>
            <Select name="doctorId" required>
              <SelectTrigger id="doctor">
                <SelectValue placeholder="Seleccione un médico" />
              </SelectTrigger>
              <SelectContent>
                {doctors.map(doc => (
                  <SelectItem key={doc.id} value={doc.id}>
                    {doc.name} - {doc.specialty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="grid gap-2">
                <Label htmlFor="date">Fecha</Label>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                        variant={"outline"}
                        className={cn(
                            "w-full justify-start text-left font-normal",
                            !date && "text-muted-foreground"
                        )}
                        >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP", { locale: es }) : <span>Elige una fecha</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                        <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                        initialFocus
                        locale={es}
                        />
                    </PopoverContent>
                </Popover>
                <Input type="hidden" name="date" value={date ? format(date, "yyyy-MM-dd") : ""} />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="time">Hora</Label>
                <Select name="time" required>
                <SelectTrigger id="time">
                    <SelectValue placeholder="Seleccione un horario" />
                </SelectTrigger>
                <SelectContent>
                    {availableTimes.map(time => (
                    <SelectItem key={time} value={time}>
                        {time}
                    </SelectItem>
                    ))}
                </SelectContent>
                </Select>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="reason">Motivo de la Visita</Label>
            <Textarea
              id="reason"
              name="reason"
              placeholder="Describa brevemente el motivo de su cita..."
              required
              className="min-h-[120px]"
            />
          </div>

          {state.message && !state.success && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error en la Reserva</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}

          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}

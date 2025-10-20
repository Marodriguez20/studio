'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { findUserByEmail, mockUsers, mockAppointments } from './data';
import type { User } from './definitions';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['patient', 'doctor']),
});

const appointmentSchema = z.object({
  doctorId: z.string(),
  date: z.string(),
  time: z.string(),
  reason: z.string().min(10),
});

export type AuthState = {
  message: string | null;
  success: boolean;
};

export async function login(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const validatedFields = loginSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Formato de correo electrónico o contraseña no válido.',
      success: false,
    };
  }

  const { email, password } = validatedFields.data;
  const user = findUserByEmail(email);

  if (!user) {
    return { message: 'Credenciales no válidas.', success: false };
  }

  // In a real app, you would compare a hashed password
  // For this demo, any password is fine

  const cookieStore = cookies();
  cookieStore.set('user', JSON.stringify(user), {
    path: '/',
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7, // 1 week
  });

  // Redirect after successful login
  const redirectUrl = user.role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard';
  redirect(redirectUrl);

  // This part is not reached due to redirect, but necessary for return type
  return { message: '¡Inicio de sesión exitoso!', success: true };
}

export async function register(prevState: AuthState, formData: FormData): Promise<AuthState> {
    const validatedFields = registerSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            message: 'Datos de registro no válidos.',
            success: false,
        };
    }

    const { name, email, password, role } = validatedFields.data;

    if (findUserByEmail(email)) {
        return { message: 'El usuario con este correo electrónico ya existe.', success: false };
    }
    
    const newUser: User = {
        id: (mockUsers.length + 1).toString(),
        name,
        email,
        role,
    };

    // In a real app, save the user to the database
    // mockUsers.push(newUser);
    console.log("New user registered (mock):", newUser);


    const cookieStore = cookies();
    cookieStore.set('user', JSON.stringify(newUser), {
        path: '/',
        httpOnly: true,
        maxAge: 60 * 60 * 24 * 7, // 1 week
    });

    const redirectUrl = role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard';
    redirect(redirectUrl);

    return { message: '¡Registro exitoso!', success: true };
}

export type AppointmentState = {
    message: string | null;
    success: boolean;
};

export async function bookAppointment(prevState: AppointmentState, formData: FormData): Promise<AppointmentState> {
    const cookieStore = cookies();
    const userCookie = cookieStore.get('user');
    if (!userCookie) {
        return { message: 'Debes iniciar sesión para reservar una cita.', success: false };
    }
    const user: User = JSON.parse(userCookie.value);
    
    const validatedFields = appointmentSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            message: 'Datos de la cita no válidos.',
            success: false,
        };
    }

    const newAppointment = {
        id: `apt${mockAppointments.length + 1}`,
        patientId: user.id,
        ...validatedFields.data,
        status: 'scheduled' as const,
    };

    // mockAppointments.push(newAppointment);
    console.log("New appointment booked (mock):", newAppointment);
    
    redirect('/patient/dashboard');

    return { message: '¡Cita reservada con éxito!', success: true };
}

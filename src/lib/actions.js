'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { findUserByEmail, mockUsers, mockAppointments } from './data';
import axios from 'axios';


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



export async function login(prevState, formData) {
  // Aquí puedes consumir tu API con axios para el login
  // Ejemplo:
  // try {
  //   const response = await axios.post('URL_DE_TU_API/login', { email, password });
  //   const user = response.data;
  //   // ... lógica con el usuario
  // } catch (error) {
  //   return { message: 'Credenciales no válidas.', success: false };
  // }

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

export async function register(prevState, formData) {
    // Aquí puedes consumir tu API con axios para el registro
    // Ejemplo:
    // try {
    //   const response = await axios.post('URL_DE_TU_API/register', validatedFields.data);
    //   const newUser = response.data;
    //   // ... lógica con el nuevo usuario
    // } catch (error) {
    //   return { message: 'El usuario con este correo electrónico ya existe.', success: false };
    // }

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
    
    const newUser = {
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



export async function bookAppointment(prevState, formData) {
    // Aquí puedes consumir tu API con axios para reservar una cita
    // Ejemplo:
    // try {
    //   const response = await axios.post('URL_DE_TU_API/appointments', newAppointment);
    //   // ... lógica de éxito
    // } catch (error) {
    //   return { message: 'No se pudo reservar la cita.', success: false };
    // }

    const cookieStore = cookies();
    const userCookie = cookieStore.get('user');
    if (!userCookie) {
        return { message: 'Debes iniciar sesión para reservar una cita.', success: false };
    }
    const user = JSON.parse(userCookie.value);
    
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
        status: 'scheduled',
    };

    // mockAppointments.push(newAppointment);
    console.log("New appointment booked (mock):", newAppointment);
    
    redirect('/patient/dashboard');

    return { message: '¡Cita reservada con éxito!', success: true };
}

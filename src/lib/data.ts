import type { Patient, Doctor, Appointment, MedicalReport } from './definitions';

export const mockUsers: (Patient | Doctor)[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    email: 'patient@test.com',
    role: 'patient',
    dateOfBirth: '1985-05-15',
    phone: '123-456-7890',
    address: 'Calle Principal 123, Ciudad, País',
  },
  {
    id: '2',
    name: 'Dra. Ana García',
    email: 'doctor@test.com',
    role: 'doctor',
    specialty: 'Cardiología',
    phone: '098-765-4321',
    office: 'Consultorio 200, Plaza Médica',
  },
  {
    id: '3',
    name: 'Alicia Johnson',
    email: 'alice@test.com',
    role: 'patient',
    dateOfBirth: '1992-11-20',
    phone: '555-123-4567',
    address: 'Avenida del Roble 456, Ciudad, País',
  },
   {
    id: '4',
    name: 'Dr. Pedro Jiménez',
    email: 'drjones@test.com',
    role: 'doctor',
    specialty: 'Pediatría',
    phone: '555-987-6543',
    office: 'Sala 101, Ala de Niños',
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: 'apt1',
    patientId: '1',
    doctorId: '2',
    date: '2024-08-10',
    time: '10:00 AM',
    reason: 'Chequeo anual',
    status: 'scheduled',
  },
  {
    id: 'apt2',
    patientId: '3',
    doctorId: '2',
    date: '2024-08-12',
    time: '02:30 PM',
    reason: 'Consulta de seguimiento por palpitaciones cardíacas.',
    status: 'scheduled',
  },
  {
    id: 'apt3',
    patientId: '1',
    doctorId: '4',
    date: '2024-07-20',
    time: '11:00 AM',
    reason: 'Síntomas de gripe en el niño',
    status: 'completed',
  },
];

export const mockMedicalReports: MedicalReport[] = [
    {
        id: 'rep1',
        patientId: '1',
        doctorId: '4',
        appointmentId: 'apt3',
        date: '2024-07-20',
        title: 'Consulta por Síntomas de Gripe',
        summary: 'El paciente presentó síntomas comunes de gripe. Se recomendó reposo, hidratación y medicamentos de venta libre. Se espera que los síntomas se resuelvan en una semana. No se requiere seguimiento adicional a menos que los síntomas empeoren.',
    },
    {
        id: 'rep2',
        patientId: '1',
        doctorId: '2',
        appointmentId: 'apt1',
        date: '2023-08-15',
        title: 'Examen Físico Anual',
        summary: 'El paciente goza de buena salud general. La presión arterial y los niveles de colesterol se encuentran dentro de los rangos normales. Se discutió la dieta y el ejercicio. Se aconsejó continuar con un estilo de vida saludable. Próximo chequeo anual programado en un año.',
    },
];

export function findUserByEmail(email: string) {
  return mockUsers.find(user => user.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string) {
    return mockUsers.find(user => user.id === id);
}

export function getAppointmentsByPatientId(patientId: string) {
    return mockAppointments.filter(apt => apt.patientId === patientId);
}

export function getAppointmentsByDoctorId(doctorId: string) {
    return mockAppointments.filter(apt => apt.doctorId === doctorId);
}

export function getReportsByPatientId(patientId: string) {
    return mockMedicalReports.filter(report => report.patientId === patientId);
}
export function getPatientsByDoctorId(doctorId: string) {
    const patientIds = new Set(mockAppointments.filter(apt => apt.doctorId === doctorId).map(apt => apt.patientId));
    return mockUsers.filter(user => user.role === 'patient' && patientIds.has(user.id)) as Patient[];
}

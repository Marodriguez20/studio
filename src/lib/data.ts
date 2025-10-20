import type { Patient, Doctor, Appointment, MedicalReport } from './definitions';

export const mockUsers: (Patient | Doctor)[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'patient@test.com',
    role: 'patient',
    dateOfBirth: '1985-05-15',
    phone: '123-456-7890',
    address: '123 Main St, Anytown, USA',
  },
  {
    id: '2',
    name: 'Dr. Jane Smith',
    email: 'doctor@test.com',
    role: 'doctor',
    specialty: 'Cardiology',
    phone: '098-765-4321',
    office: 'Suite 200, Medical Plaza',
  },
  {
    id: '3',
    name: 'Alice Johnson',
    email: 'alice@test.com',
    role: 'patient',
    dateOfBirth: '1992-11-20',
    phone: '555-123-4567',
    address: '456 Oak Ave, Anytown, USA',
  },
   {
    id: '4',
    name: 'Dr. Peter Jones',
    email: 'drjones@test.com',
    role: 'doctor',
    specialty: 'Pediatrics',
    phone: '555-987-6543',
    office: 'Room 101, Childrens Wing',
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: 'apt1',
    patientId: '1',
    doctorId: '2',
    date: '2024-08-10',
    time: '10:00 AM',
    reason: 'Annual check-up',
    status: 'scheduled',
  },
  {
    id: 'apt2',
    patientId: '3',
    doctorId: '2',
    date: '2024-08-12',
    time: '02:30 PM',
    reason: 'Follow-up consultation for heart palpitations.',
    status: 'scheduled',
  },
  {
    id: 'apt3',
    patientId: '1',
    doctorId: '4',
    date: '2024-07-20',
    time: '11:00 AM',
    reason: 'Kid\'s flu symptoms',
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
        title: 'Consultation for Flu Symptoms',
        summary: 'Patient presented with common flu symptoms. Recommended rest, hydration, and over-the-counter medication. Symptoms are expected to resolve within a week. No further follow-up required unless symptoms worsen.',
    },
    {
        id: 'rep2',
        patientId: '1',
        doctorId: '2',
        appointmentId: 'apt1',
        date: '2023-08-15',
        title: 'Annual Physical Exam',
        summary: 'Patient is in good general health. Blood pressure and cholesterol levels are within normal ranges. Discussed diet and exercise. Advised to continue with a healthy lifestyle. Next annual check-up scheduled in one year.',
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

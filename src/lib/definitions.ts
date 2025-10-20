export type User = {
  id: string;
  name: string;
  email: string;
  role: 'patient' | 'doctor';
};

export type Patient = User & {
  role: 'patient';
  dateOfBirth: string;
  phone: string;
  address: string;
};

export type Doctor = User & {
  role: 'doctor';
  specialty: string;
  phone: string;
  office: string;
};

export type Appointment = {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  reason: string;
  status: 'scheduled' | 'completed' | 'canceled';
};

export type MedicalReport = {
  id: string;
  patientId: string;
  doctorId: string;
  appointmentId: string;
  date: string;
  title: string;
  summary: string;
};

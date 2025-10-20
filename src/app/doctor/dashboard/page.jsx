import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAppointmentsByDoctorId, getPatientsByDoctorId, findUserById } from '@/lib/data';

import DoctorDashboardClientPage from '@/components/doctor/dashboard-client-page';

export default function DoctorDashboardPage() {
    const cookieStore = cookies();
    const userCookie = cookieStore.get('user');

    if (!userCookie) {
        redirect('/login');
    }

    const doctor = JSON.parse(userCookie.value);
    
    const appointmentsData = getAppointmentsByDoctorId(doctor.id);
    const patients = getPatientsByDoctorId(doctor.id);

    const appointments = appointmentsData.map(apt => {
        const patient = findUserById(apt.patientId);
        return { ...apt, patientName: patient?.name || 'Paciente Desconocido' };
    });

    return <DoctorDashboardClientPage doctor={doctor} appointments={appointments} patients={patients} />;
}

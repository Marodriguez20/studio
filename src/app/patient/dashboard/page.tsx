import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAppointmentsByPatientId, getReportsByPatientId, findUserById } from '@/lib/data';
import type { Patient } from '@/lib/definitions';
import PatientDashboardClientPage from '@/components/patient/dashboard-client-page';

export default function PatientDashboardPage() {
    const cookieStore = cookies();
    const userCookie = cookieStore.get('user');

    if (!userCookie) {
        redirect('/login');
    }

    const patient = JSON.parse(userCookie.value) as Patient;
    
    const appointmentsData = getAppointmentsByPatientId(patient.id);
    const reportsData = getReportsByPatientId(patient.id);

    const appointments = appointmentsData.map(apt => {
        const doctor = findUserById(apt.doctorId);
        return { ...apt, doctorName: doctor?.name || 'Médico Desconocido' };
    });

    const reports = reportsData.map(report => {
        const doctor = findUserById(report.doctorId);
        return { ...report, doctorName: doctor?.name || 'Médico Desconocido' };
    });

    return <PatientDashboardClientPage patient={patient} appointments={appointments} reports={reports} />;
}

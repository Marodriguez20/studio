import { AppointmentForm } from '@/components/appointments/appointment-form';
import { mockUsers } from '@/lib/data';


export default function BookAppointmentPage() {
    const doctors = mockUsers.filter(user => user.role === 'doctor');
    return (
        <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center p-4 md:p-8">
            <AppointmentForm doctors={doctors}/>
        </div>
    );
}

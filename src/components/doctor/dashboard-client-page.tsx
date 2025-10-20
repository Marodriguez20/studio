'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Users, FilePlus } from 'lucide-react';
import type { Doctor, Patient, Appointment } from '@/lib/definitions';
import AppointmentsManagement from "./appointments-management";
import PatientList from "./patient-list";
import MedicalReportForm from "./medical-report-form";

type DoctorDashboardClientPageProps = {
    doctor: Doctor;
    appointments: (Appointment & { patientName: string; })[];
    patients: Patient[];
};

export default function DoctorDashboardClientPage({ doctor, appointments, patients }: DoctorDashboardClientPageProps) {
  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Welcome, {doctor.name}</h1>
        <p className="text-muted-foreground">Your professional dashboard for patient management.</p>
      </div>
      
      <Tabs defaultValue="appointments" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-lg">
          <TabsTrigger value="appointments"><Calendar className="mr-2 h-4 w-4" />Appointments</TabsTrigger>
          <TabsTrigger value="patients"><Users className="mr-2 h-4 w-4" />Patients</TabsTrigger>
          <TabsTrigger value="new_report"><FilePlus className="mr-2 h-4 w-4" />New Report</TabsTrigger>
        </TabsList>
        <TabsContent value="appointments">
            <AppointmentsManagement appointments={appointments} />
        </TabsContent>
        <TabsContent value="patients">
            <PatientList patients={patients} />
        </TabsContent>
        <TabsContent value="new_report">
            <MedicalReportForm doctor={doctor} patients={patients} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

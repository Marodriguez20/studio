'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Doctor, Patient } from "@/lib/definitions";
import { useToast } from "@/hooks/use-toast";

export default function MedicalReportForm({ doctor, patients }: { doctor: Doctor, patients: Patient[] }) {
    const { toast } = useToast();

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // In a real app, this would be a server action
        console.log("Submitting medical report...");
        toast({
            title: "Report Submitted",
            description: "The medical report has been saved (mock).",
        });
        event.currentTarget.reset();
    };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Medical Report</CardTitle>
        <CardDescription>Fill out the details below to generate a new report.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="patient">Patient</Label>
              <Select name="patientId" required>
                <SelectTrigger id="patient">
                  <SelectValue placeholder="Select a patient" />
                </SelectTrigger>
                <SelectContent>
                    {patients.map(p => (
                        <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input id="date" name="date" type="date" defaultValue={new Date().toISOString().split('T')[0]} required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="title">Report Title</Label>
            <Input id="title" name="title" placeholder="e.g., Annual Check-up Summary" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="summary">Summary</Label>
            <Textarea id="summary" name="summary" placeholder="Enter patient summary, diagnosis, and treatment plan..." className="min-h-[200px]" required />
          </div>
          <div className="flex justify-end pt-4">
            <Button type="submit">Save Report</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

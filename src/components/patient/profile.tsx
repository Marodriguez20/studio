import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Patient } from "@/lib/definitions";

export default function Profile({ patient }: { patient: Patient }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Information</CardTitle>
        <CardDescription>View and manage your personal details.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue={patient.name} readOnly />
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" defaultValue={patient.email} readOnly />
            </div>
            <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth</Label>
                <Input id="dob" defaultValue={patient.dateOfBirth} readOnly />
            </div>
            <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" defaultValue={patient.phone} readOnly />
            </div>
        </div>
        <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input id="address" defaultValue={patient.address} readOnly />
        </div>
        <div className="flex justify-end pt-4">
            <Button disabled>Edit Profile</Button>
        </div>
      </CardContent>
    </Card>
  );
}

import { useState } from "react";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ArrowLeft, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import PublicLayout from "@/components/layout/PublicLayout";

const enrollmentSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  middleName: z.string().optional(),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Gender is required"),
  address: z.string().min(10, "Address is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number is required"),
  previousSchool: z.string().min(2, "Previous school is required"),
  gradeLevel: z.string().min(1, "Grade level is required"),
  guardianName: z.string().min(2, "Guardian name is required"),
  guardianContact: z.string().min(10, "Guardian contact is required"),
});

type EnrollmentFormValues = z.infer<typeof enrollmentSchema>;

export default function EnrollmentPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);

  const form = useForm<EnrollmentFormValues>({
    resolver: zodResolver(enrollmentSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
    },
  });

  const onSubmit = async (data: EnrollmentFormValues) => {
    setIsLoading(true);
    // Simulate API submission
    setTimeout(() => {
      setIsLoading(false);
      setStep(2); // Move to success step
      toast({
        title: "Enrollment Submitted!",
        description: "We have received your application. Please check your email for the next steps.",
      });
    }, 2000);
  };

  if (step === 2) {
    return (
      <PublicLayout>
        <div className="container mx-auto px-4 py-20 flex flex-col items-center text-center max-w-lg">
          <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <h1 className="font-serif text-3xl font-bold mb-4">Application Received!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for enrolling at Immaculate Conception High School. Your reference number is <span className="font-mono font-bold text-primary">ENR-2026-8832</span>.
          </p>
          <div className="space-y-4 w-full">
            <Button className="w-full bg-primary" onClick={() => window.print()}>Download Registration Form</Button>
            <Link href="/">
              <Button variant="outline" className="w-full">Return to Home</Button>
            </Link>
          </div>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <div className="bg-muted/30 min-h-screen py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="mb-8">
            <Link href="/">
              <Button variant="ghost" className="pl-0 hover:bg-transparent hover:text-primary mb-2">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
              </Button>
            </Link>
            <h1 className="font-serif text-3xl font-bold text-foreground">Online Enrollment Form</h1>
            <p className="text-muted-foreground">School Year 2026-2027</p>
          </div>

          <Card>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>Student Information</CardTitle>
                <CardDescription>Please enter the student's personal details accurately.</CardDescription>
              </CardHeader>
              <Separator />
              <CardContent className="space-y-6 pt-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" {...form.register("firstName")} placeholder="Maria" />
                    {form.formState.errors.firstName && <p className="text-xs text-destructive">{form.formState.errors.firstName.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" {...form.register("lastName")} placeholder="Santos" />
                    {form.formState.errors.lastName && <p className="text-xs text-destructive">{form.formState.errors.lastName.message}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input id="dateOfBirth" type="date" {...form.register("dateOfBirth")} />
                     {form.formState.errors.dateOfBirth && <p className="text-xs text-destructive">{form.formState.errors.dateOfBirth.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select onValueChange={(val) => form.setValue("gender", val)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                     {form.formState.errors.gender && <p className="text-xs text-destructive">{form.formState.errors.gender.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Permanent Address</Label>
                  <Textarea id="address" {...form.register("address")} placeholder="123 Street Name, Barangay, City" />
                   {form.formState.errors.address && <p className="text-xs text-destructive">{form.formState.errors.address.message}</p>}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" {...form.register("email")} placeholder="email@example.com" />
                     {form.formState.errors.email && <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" {...form.register("phone")} placeholder="0912 345 6789" />
                     {form.formState.errors.phone && <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>}
                  </div>
                </div>

                <Separator className="my-4" />
                <h3 className="font-serif font-bold text-lg">Academic Information</h3>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="gradeLevel">Incoming Grade Level</Label>
                    <Select onValueChange={(val) => form.setValue("gradeLevel", val)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Grade Level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7">Grade 7</SelectItem>
                        <SelectItem value="8">Grade 8</SelectItem>
                        <SelectItem value="9">Grade 9</SelectItem>
                        <SelectItem value="10">Grade 10</SelectItem>
                        <SelectItem value="11">Grade 11 (Senior High)</SelectItem>
                        <SelectItem value="12">Grade 12 (Senior High)</SelectItem>
                      </SelectContent>
                    </Select>
                     {form.formState.errors.gradeLevel && <p className="text-xs text-destructive">{form.formState.errors.gradeLevel.message}</p>}
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="previousSchool">Previous School</Label>
                    <Input id="previousSchool" {...form.register("previousSchool")} placeholder="School Name" />
                     {form.formState.errors.previousSchool && <p className="text-xs text-destructive">{form.formState.errors.previousSchool.message}</p>}
                  </div>
                </div>

                 <div className="space-y-2">
                  <Label>Required Documents (PSA Birth Certificate, Report Card)</Label>
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-muted/50 transition-colors">
                    <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                    <p className="text-sm font-medium">Click to upload or drag and drop</p>
                    <p className="text-xs text-muted-foreground">PDF, JPG up to 5MB</p>
                  </div>
                </div>

                 <Separator className="my-4" />
                <h3 className="font-serif font-bold text-lg">Guardian Information</h3>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="guardianName">Parent/Guardian Name</Label>
                    <Input id="guardianName" {...form.register("guardianName")} placeholder="Full Name" />
                     {form.formState.errors.guardianName && <p className="text-xs text-destructive">{form.formState.errors.guardianName.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guardianContact">Contact Number</Label>
                    <Input id="guardianContact" {...form.register("guardianContact")} placeholder="0912 345 6789" />
                     {form.formState.errors.guardianContact && <p className="text-xs text-destructive">{form.formState.errors.guardianContact.message}</p>}
                  </div>
                </div>

              </CardContent>
              <CardFooter className="bg-muted/30 px-6 py-4 flex justify-end gap-4">
                 <Link href="/">
                  <Button variant="outline" type="button">Cancel</Button>
                 </Link>
                <Button type="submit" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold" disabled={isLoading}>
                   {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Submit Application"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    </PublicLayout>
  );
}

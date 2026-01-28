import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { GraduationCap, Loader2, ArrowLeft, UserPlus, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

const loginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z.string().min(1, { message: "Password is required" }),
});

const teacherRegisterSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  employeeId: z.string().min(1, "Employee ID is required"),
  email: z.string().email("Invalid email address"),
  department: z.string().min(1, "Department is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const studentRegisterSchema = z.object({
  studentId: z.string().min(1, "Student ID is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;
type TeacherRegisterValues = z.infer<typeof teacherRegisterSchema>;
type StudentRegisterValues = z.infer<typeof studentRegisterSchema>;

export default function AuthPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register-teacher" | "register-student">("login");

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const teacherForm = useForm<TeacherRegisterValues>({
    resolver: zodResolver(teacherRegisterSchema),
    defaultValues: { fullName: "", employeeId: "", email: "", department: "", password: "" },
  });

  const studentForm = useForm<StudentRegisterValues>({
    resolver: zodResolver(studentRegisterSchema),
    defaultValues: { studentId: "", lastName: "", email: "", password: "" },
  });

  const onLogin = async (data: LoginFormValues) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (data.email.includes("admin")) {
        setLocation("/admin");
        toast({ title: "Welcome back, Admin!" });
      } else if (data.email.includes("teacher")) {
        setLocation("/teacher");
        toast({ title: "Welcome back, Teacher!" });
      } else {
        setLocation("/student");
        toast({ title: "Welcome back, Student!" });
      }
    }, 1500);
  };

  const onRegisterTeacher = async (data: TeacherRegisterValues) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast({ title: "Account Created!", description: "Faculty account registered." });
      setAuthMode("login");
    }, 2000);
  };

  const onRegisterStudent = async (data: StudentRegisterValues) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast({ 
        title: "Account Activated!", 
        description: "Returning student portal access granted. You can now log in." 
      });
      setAuthMode("login");
    }, 2000);
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex flex-col justify-between bg-primary p-12 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.4)_100%)] z-10"></div>
        <div className="absolute inset-0 opacity-10" style={{ 
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", 
          backgroundSize: "32px 32px" 
        }}></div>
        <div className="relative z-20">
          <div className="flex items-center gap-2 mb-8">
            <GraduationCap className="h-8 w-8 text-secondary" />
            <span className="font-serif font-bold text-xl">ICHS Portal</span>
          </div>
        </div>
        <div className="relative z-20 max-w-md">
          <h2 className="font-serif text-4xl font-bold mb-6 leading-tight">
            "Education is the most powerful weapon which you can use to change the world."
          </h2>
          <p className="text-primary-foreground/80 text-lg italic">- Nelson Mandela</p>
        </div>
        <div className="relative z-20 text-sm text-primary-foreground/60">
          © 2026 Immaculate Conception High School
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-6 bg-background overflow-y-auto">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="text-center md:text-left">
            <Link href="/">
              <Button variant="ghost" className="pl-0 hover:bg-transparent hover:text-primary mb-4">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
              </Button>
            </Link>
            <h1 className="font-serif text-3xl font-bold text-foreground">
              {authMode === "login" ? "Welcome Back" : authMode === "register-teacher" ? "Create Faculty Account" : "Activate Student Portal"}
            </h1>
            <p className="text-muted-foreground mt-2">
              {authMode === "login" ? "Sign in to your account to continue" : "Please provide your details below"}
            </p>
          </div>

          {authMode === "login" ? (
            <Tabs defaultValue="student" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="student">Student</TabsTrigger>
                <TabsTrigger value="teacher">Teacher</TabsTrigger>
                <TabsTrigger value="admin">Admin</TabsTrigger>
              </TabsList>

              {["student", "teacher", "admin"].map((role) => (
                <TabsContent key={role} value={role}>
                  <Card className="border-none shadow-none">
                    <form onSubmit={loginForm.handleSubmit(onLogin)}>
                      <CardContent className="space-y-4 p-0">
                        <div className="space-y-2">
                          <Label htmlFor={`${role}-email`}>Email Address</Label>
                          <Input id={`${role}-email`} type="email" placeholder={`${role}@ichs.edu.ph`} {...loginForm.register("email")} className="h-11" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`${role}-password`}>Password</Label>
                          <Input id={`${role}-password`} type="password" placeholder="••••••••" {...loginForm.register("password")} className="h-11" required />
                        </div>
                      </CardContent>
                      <CardFooter className="p-0 mt-6 flex flex-col gap-3">
                        <Button type="submit" className="w-full h-11 text-base bg-primary" disabled={isLoading}>
                          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign In"}
                        </Button>
                        {role === "student" && (
                          <Button type="button" variant="outline" className="w-full h-11 gap-2 border-primary/20 text-primary" onClick={() => setAuthMode("register-student")}>
                            <ShieldCheck className="h-4 w-4" /> Old Student? Create Account
                          </Button>
                        )}
                        {role === "teacher" && (
                          <Button type="button" variant="outline" className="w-full h-11 gap-2" onClick={() => setAuthMode("register-teacher")}>
                            <UserPlus className="h-4 w-4" /> Create Teacher Account
                          </Button>
                        )}
                      </CardFooter>
                    </form>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          ) : authMode === "register-teacher" ? (
            <Card className="border-none shadow-none">
              <form onSubmit={teacherForm.handleSubmit(onRegisterTeacher)}>
                <CardContent className="space-y-4 p-0">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="reg-name">Full Name</Label>
                      <Input id="reg-name" {...teacherForm.register("fullName")} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="reg-id">Employee ID</Label>
                      <Input id="reg-id" {...teacherForm.register("employeeId")} required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-email">School Email</Label>
                    <Input id="reg-email" type="email" {...teacherForm.register("email")} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-dept">Department</Label>
                    <Input id="reg-dept" {...teacherForm.register("department")} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-pass">Password</Label>
                    <Input id="reg-pass" type="password" {...teacherForm.register("password")} required />
                  </div>
                </CardContent>
                <CardFooter className="p-0 mt-6 flex flex-col gap-3">
                  <Button type="submit" className="w-full h-11 bg-primary" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Register Faculty Account"}
                  </Button>
                  <Button type="button" variant="ghost" className="w-full h-11" onClick={() => setAuthMode("login")}>Back to Login</Button>
                </CardFooter>
              </form>
            </Card>
          ) : (
            <Card className="border-none shadow-none">
              <form onSubmit={studentForm.handleSubmit(onRegisterStudent)}>
                <CardContent className="space-y-4 p-0">
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/10 mb-2">
                    <p className="text-xs text-primary font-medium leading-relaxed">
                      For returning students: Enter your existing Student ID and Last Name as registered in school records to activate your portal.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="std-id">Student ID</Label>
                      <Input id="std-id" placeholder="2023-XXXX" {...studentForm.register("studentId")} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="std-last">Last Name</Label>
                      <Input id="std-last" placeholder="Santos" {...studentForm.register("lastName")} required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="std-email">Preferred Email</Label>
                    <Input id="std-email" type="email" placeholder="maria@email.com" {...studentForm.register("email")} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="std-pass">Create Password</Label>
                    <Input id="std-pass" type="password" placeholder="••••••••" {...studentForm.register("password")} required />
                  </div>
                </CardContent>
                <CardFooter className="p-0 mt-6 flex flex-col gap-3">
                  <Button type="submit" className="w-full h-11 bg-primary" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Activate Portal Access"}
                  </Button>
                  <Button type="button" variant="ghost" className="w-full h-11" onClick={() => setAuthMode("login")}>Back to Login</Button>
                </CardFooter>
              </form>
            </Card>
          )}

          <div className="text-center text-sm text-muted-foreground mt-8">
            New student? <Link href="/enroll"><a className="font-medium text-primary hover:underline">Enroll now</a></Link>
          </div>
        </div>
      </div>
    </div>
  );
}

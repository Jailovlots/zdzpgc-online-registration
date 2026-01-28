import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { GraduationCap, Loader2, ArrowLeft, UserPlus } from "lucide-react";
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

const registerSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  employeeId: z.string().min(1, "Employee ID is required"),
  email: z.string().email("Invalid email address"),
  department: z.string().min(1, "Department is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;
type RegisterFormValues = z.infer<typeof registerSchema>;

export default function AuthPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { 
      fullName: "", 
      employeeId: "", 
      email: "", 
      department: "", 
      password: "" 
    },
  });

  const onLogin = async (data: LoginFormValues) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (data.email.includes("admin")) {
        setLocation("/admin");
        toast({ title: "Welcome back, Admin!", description: "Successfully logged in." });
      } else if (data.email.includes("teacher")) {
        setLocation("/teacher");
        toast({ title: "Welcome back, Teacher!", description: "Successfully logged in." });
      } else {
        setLocation("/student");
        toast({ title: "Welcome back, Student!", description: "Successfully logged in." });
      }
    }, 1500);
  };

  const onRegisterTeacher = async (data: RegisterFormValues) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast({ 
        title: "Account Created!", 
        description: "Your teacher account has been registered. You can now log in." 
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
              {authMode === "login" ? "Welcome Back" : "Create Faculty Account"}
            </h1>
            <p className="text-muted-foreground mt-2">
              {authMode === "login" ? "Sign in to your account to continue" : "Register as a faculty member of ICHS"}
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
                          <Input 
                            id={`${role}-email`} 
                            type="email" 
                            placeholder={`${role}@ichs.edu.ph`}
                            {...loginForm.register("email")}
                            className="h-11"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`${role}-password`}>Password</Label>
                          <Input 
                            id={`${role}-password`} 
                            type="password" 
                            placeholder="••••••••"
                            {...loginForm.register("password")}
                            className="h-11"
                            required
                          />
                        </div>
                      </CardContent>
                      <CardFooter className="p-0 mt-6 flex flex-col gap-4">
                        <Button type="submit" className="w-full h-11 text-base bg-primary hover:bg-primary/90" disabled={isLoading}>
                          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign In"}
                        </Button>
                        {role === "teacher" && (
                          <Button 
                            type="button" 
                            variant="outline" 
                            className="w-full h-11 gap-2"
                            onClick={() => setAuthMode("register")}
                          >
                            <UserPlus className="h-4 w-4" /> Create Teacher Account
                          </Button>
                        )}
                      </CardFooter>
                    </form>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          ) : (
            <Card className="border-none shadow-none">
              <form onSubmit={registerForm.handleSubmit(onRegisterTeacher)}>
                <CardContent className="space-y-4 p-0">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="reg-name">Full Name</Label>
                      <Input id="reg-name" placeholder="John Reyes" {...registerForm.register("fullName")} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="reg-id">Employee ID</Label>
                      <Input id="reg-id" placeholder="T-2026-001" {...registerForm.register("employeeId")} required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-email">School Email</Label>
                    <Input id="reg-email" type="email" placeholder="john.reyes@ichs.edu.ph" {...registerForm.register("email")} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-dept">Department</Label>
                    <Input id="reg-dept" placeholder="Mathematics" {...registerForm.register("department")} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-pass">Password</Label>
                    <Input id="reg-pass" type="password" placeholder="••••••••" {...registerForm.register("password")} required />
                  </div>
                </CardContent>
                <CardFooter className="p-0 mt-6 flex flex-col gap-3">
                  <Button type="submit" className="w-full h-11 text-base bg-primary" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Register Account"}
                  </Button>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    className="w-full h-11"
                    onClick={() => setAuthMode("login")}
                  >
                    Already have an account? Sign In
                  </Button>
                </CardFooter>
              </form>
            </Card>
          )}

          <div className="text-center text-sm text-muted-foreground mt-8">
            New student?{" "}
            <Link href="/enroll"><a className="font-medium text-primary hover:underline">Enroll now</a></Link>
          </div>
        </div>
      </div>
    </div>
  );
}

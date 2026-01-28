import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { GraduationCap, Loader2, ArrowLeft } from "lucide-react";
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

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AuthPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      
      // Mock routing based on email convention for demo
      if (data.email.includes("admin")) {
        setLocation("/admin");
        toast({ title: "Welcome back, Admin!", description: "Successfully logged in to the dashboard." });
      } else if (data.email.includes("teacher")) {
        setLocation("/teacher"); // Future: teacher dashboard
        toast({ title: "Welcome back, Teacher!", description: "Successfully logged in to the faculty portal." });
      } else {
        setLocation("/student");
        toast({ title: "Welcome back, Student!", description: "Successfully logged in to your student portal." });
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* Left Side - Visual */}
      <div className="hidden md:flex flex-col justify-between bg-primary p-12 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.4)_100%)] z-10"></div>
        
        {/* Pattern Overlay */}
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

      {/* Right Side - Form */}
      <div className="flex flex-col items-center justify-center p-6 bg-background">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="text-center md:text-left">
            <Link href="/">
              <Button variant="ghost" className="pl-0 hover:bg-transparent hover:text-primary mb-4">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
              </Button>
            </Link>
            <h1 className="font-serif text-3xl font-bold text-foreground">Welcome Back</h1>
            <p className="text-muted-foreground mt-2">Sign in to your account to continue</p>
          </div>

          <Tabs defaultValue="student" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="student">Student</TabsTrigger>
              <TabsTrigger value="teacher">Teacher</TabsTrigger>
              <TabsTrigger value="admin">Admin</TabsTrigger>
            </TabsList>

            {["student", "teacher", "admin"].map((role) => (
              <TabsContent key={role} value={role}>
                <Card className="border-none shadow-none">
                  <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardContent className="space-y-4 p-0">
                      <div className="space-y-2">
                        <Label htmlFor={`${role}-email`}>Email Address</Label>
                        <Input 
                          id={`${role}-email`} 
                          type="email" 
                          placeholder={`${role}@ichs.edu.ph`}
                          {...form.register("email")}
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
                          {...form.register("password")}
                          className="h-11"
                          required
                        />
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2 cursor-pointer text-muted-foreground">
                          <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                          Remember me
                        </label>
                        <a href="#" className="text-primary hover:underline font-medium">Forgot password?</a>
                      </div>
                    </CardContent>
                    <CardFooter className="p-0 mt-6">
                      <Button type="submit" className="w-full h-11 text-base bg-primary hover:bg-primary/90" disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign In"}
                      </Button>
                    </CardFooter>
                  </form>
                </Card>
              </TabsContent>
            ))}
          </Tabs>

          <div className="text-center text-sm text-muted-foreground mt-8">
            Don't have an account yet?{" "}
            <Link href="/enroll"><a className="font-medium text-primary hover:underline">Enroll now</a></Link>
          </div>
          
          <div className="mt-8 p-4 bg-muted/50 rounded-lg text-xs text-muted-foreground">
            <p className="font-semibold mb-1">Demo Credentials:</p>
            <p>Student: student@ichs.edu.ph / password</p>
            <p>Admin: admin@ichs.edu.ph / password</p>
          </div>
        </div>
      </div>
    </div>
  );
}

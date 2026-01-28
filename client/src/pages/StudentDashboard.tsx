import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { mockGrades, mockTuition, mockAnnouncements } from "@/lib/mockData";
import { CreditCard, Calendar, Book, Clock, Bell } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export default function StudentDashboard() {
  const { toast } = useToast();
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const handlePayment = (provider: string) => {
    setIsPaymentOpen(false);
    toast({
      title: "Payment Initiated",
      description: `Redirecting to ${provider} secure gateway...`,
    });
  };

  const pendingTuition = mockTuition.filter(t => t.status === "Pending");
  const totalDue = pendingTuition.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">Welcome back, Maria!</h1>
          <p className="text-muted-foreground">Grade 10-A • Student ID: 2023-0158</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-primary text-primary-foreground border-none shadow-lg shadow-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-primary-foreground/80">General Average</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">92.5</div>
              <p className="text-xs text-primary-foreground/60 mt-1">Top 5% of class</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Tuition Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">₱{totalDue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">Due: March 15, 2026</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">98%</div>
              <p className="text-xs text-muted-foreground mt-1">2 absences this quarter</p>
            </CardContent>
          </Card>

           <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Next Class</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">Math</div>
              <p className="text-xs text-muted-foreground mt-1">Rm. 304 • 10:00 AM</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Chart Section */}
          <div className="md:col-span-2 space-y-6">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Academic Performance</CardTitle>
                <CardDescription>Quarterly grade progression per subject</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockGrades}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="subject" tickLine={false} axisLine={false} />
                    <YAxis domain={[80, 100]} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="grade" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Book className="h-5 w-5 text-primary" />
                    Subject Grades
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockGrades.map((grade) => (
                      <div key={grade.subject} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">{grade.subject}</p>
                          <p className="text-xs text-muted-foreground">{grade.teacher}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Progress value={grade.grade} className="w-16 h-2" />
                          <span className="font-bold text-sm">{grade.grade}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Today's Schedule
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 relative pl-4 border-l border-border">
                    {[
                      { time: "08:00 AM", subject: "Homeroom", room: "Rm. 304" },
                      { time: "09:00 AM", subject: "English", room: "Rm. 304" },
                      { time: "10:00 AM", subject: "Mathematics", room: "Rm. 304" },
                      { time: "11:00 AM", subject: "Lunch Break", room: "Canteen" },
                      { time: "01:00 PM", subject: "Science", room: "Lab 2" },
                    ].map((item, i) => (
                      <div key={i} className="relative">
                        <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background"></div>
                        <p className="text-xs text-muted-foreground font-medium">{item.time}</p>
                        <p className="font-medium text-sm">{item.subject}</p>
                        <p className="text-xs text-muted-foreground">{item.room}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Sidebar Section */}
          <div className="space-y-6">
             <Card className="bg-card border-l-4 border-l-secondary">
              <CardHeader>
                <CardTitle className="text-lg">Tuition Payment</CardTitle>
                <CardDescription>Upcoming payment deadlines</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Amount Due</span>
                  <span className="font-bold text-lg">₱{totalDue.toLocaleString()}</span>
                </div>
                
                <Dialog open={isPaymentOpen} onOpenChange={setIsPaymentOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white shadow-md">
                      <CreditCard className="mr-2 h-4 w-4" /> Pay Online
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Secure Tuition Payment</DialogTitle>
                      <DialogDescription>
                        Select your preferred payment method. Transactions are secured and encrypted.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <Button variant="outline" className="h-16 justify-start px-4 gap-4 hover:border-primary hover:bg-primary/5" onClick={() => handlePayment("PayPal")}>
                        <div className="h-8 w-8 bg-blue-100 rounded flex items-center justify-center text-blue-700 font-bold text-xs">P</div>
                        <div className="text-left">
                          <div className="font-semibold">PayPal</div>
                          <div className="text-xs text-muted-foreground">International & Credit Cards</div>
                        </div>
                      </Button>
                      <Button variant="outline" className="h-16 justify-start px-4 gap-4 hover:border-primary hover:bg-primary/5" onClick={() => handlePayment("GCash")}>
                        <div className="h-8 w-8 bg-blue-500 rounded flex items-center justify-center text-white font-bold text-xs">G</div>
                        <div className="text-left">
                          <div className="font-semibold">GCash</div>
                          <div className="text-xs text-muted-foreground">E-Wallet Payment</div>
                        </div>
                      </Button>
                      <Button variant="outline" className="h-16 justify-start px-4 gap-4 hover:border-primary hover:bg-primary/5" onClick={() => handlePayment("PayMaya")}>
                         <div className="h-8 w-8 bg-green-500 rounded flex items-center justify-center text-white font-bold text-xs">M</div>
                        <div className="text-left">
                          <div className="font-semibold">PayMaya</div>
                          <div className="text-xs text-muted-foreground">Maya Wallet</div>
                        </div>
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <div className="text-xs text-center text-muted-foreground pt-2">
                  <p>Secure SSL Encrypted Payment</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-secondary" />
                  Announcements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockAnnouncements.map((announcement) => (
                  <div key={announcement.id} className="pb-4 border-b last:border-0 last:pb-0">
                    <h4 className="font-semibold text-sm line-clamp-1">{announcement.title}</h4>
                    <p className="text-xs text-muted-foreground mb-1">{announcement.date}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">{announcement.content}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

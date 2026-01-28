import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  BookOpen, 
  Calendar, 
  ClipboardCheck, 
  MessageSquare, 
  Plus,
  MoreHorizontal
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

export default function TeacherDashboard() {
  const myClasses = [
    { id: 1, name: "Mathematics 10", section: "10-A", students: 35, time: "10:00 AM - 11:00 AM" },
    { id: 2, name: "Advanced Algebra", section: "11-B", students: 28, time: "01:00 PM - 02:00 PM" },
  ];

  const recentSubmissions = [
    { id: 1, student: "Maria Santos", task: "Quiz #3 - Trigonometry", status: "Pending", date: "Today" },
    { id: 2, student: "Juan Dela Cruz", task: "Quiz #3 - Trigonometry", status: "Graded", date: "Yesterday" },
  ];

  return (
    <DashboardLayout role="teacher">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground">Faculty Portal</h1>
            <p className="text-muted-foreground">Welcome back, Mr. Reyes! Here's your schedule for today.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button className="gap-2 bg-primary">
              <Plus className="h-4 w-4" /> Create New Assignment
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">63</div>
              <p className="text-xs text-muted-foreground mt-1">Across 2 sections</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Average Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">96.8%</div>
              <p className="text-xs text-muted-foreground mt-1">Last 30 days</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">12</div>
              <p className="text-xs text-muted-foreground mt-1">To be graded</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Next Class In</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">45 mins</div>
              <p className="text-xs text-muted-foreground mt-1">Room 304</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>My Classes</CardTitle>
              <CardDescription>Active subjects and schedules</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Subject</TableHead>
                    <TableHead>Section</TableHead>
                    <TableHead>Students</TableHead>
                    <TableHead>Schedule</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {myClasses.map((cls) => (
                    <TableRow key={cls.id}>
                      <TableCell className="font-medium">{cls.name}</TableCell>
                      <TableCell>{cls.section}</TableCell>
                      <TableCell>{cls.students}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{cls.time}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">View Class</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Student submissions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentSubmissions.map((sub) => (
                <div key={sub.id} className="flex items-center justify-between p-3 rounded-lg border bg-muted/30">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{sub.student}</p>
                    <p className="text-xs text-muted-foreground">{sub.task}</p>
                  </div>
                  <Badge variant={sub.status === "Pending" ? "outline" : "default"} 
                    className={sub.status === "Pending" ? "text-amber-600 border-amber-200" : ""}>
                    {sub.status}
                  </Badge>
                </div>
              ))}
              <Button variant="outline" className="w-full text-xs h-8">View All Submissions</Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-1">
             <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5 text-primary" />
                Quick Grading
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                <h4 className="font-bold text-sm mb-1">Weekly Quiz #2</h4>
                <p className="text-xs text-muted-foreground mb-3">Algebra Essentials</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">Progress: 24/35</span>
                  <span className="text-xs font-bold text-primary">68%</span>
                </div>
                <div className="mt-2 h-1.5 w-full bg-primary/10 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: '68%' }}></div>
                </div>
                <Button className="w-full mt-4 h-9 text-xs">Continue Grading</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-1">
             <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-secondary" />
                Messages
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs">LP</div>
                  <div className="flex-1">
                    <p className="text-xs font-bold">Mrs. Lim (English)</p>
                    <p className="text-xs text-muted-foreground line-clamp-1">Did you finalize the exam schedule?</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs">MS</div>
                  <div className="flex-1">
                    <p className="text-xs font-bold">Maria Santos</p>
                    <p className="text-xs text-muted-foreground line-clamp-1">Sir, I have a question about the assignment...</p>
                  </div>
                </div>
              </div>
              <Button variant="ghost" className="w-full text-xs h-8 border">Open Inbox</Button>
            </CardContent>
          </Card>

          <Card className="md:col-span-1">
             <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Meetings
              </CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-3">
                  <div className="p-2 border rounded text-xs">
                    <p className="font-bold">Faculty Meeting</p>
                    <p className="text-muted-foreground">Tomorrow, 03:00 PM • Conf. Room</p>
                  </div>
                  <div className="p-2 border rounded text-xs">
                    <p className="font-bold">Parent-Teacher Conf.</p>
                    <p className="text-muted-foreground">Fri, 02:00 PM • Zoom</p>
                  </div>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

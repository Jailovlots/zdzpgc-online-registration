import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Download, MoreHorizontal, UserPlus } from "lucide-react";
import { mockStudents } from "@/lib/mockData";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage users, enrollments, and system settings</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" /> Export Reports
            </Button>
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4" /> New Announcement
            </Button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: "Total Students", value: "1,248", change: "+12% this year" },
            { label: "Faculty Members", value: "84", change: "Full capacity" },
            { label: "Pending Enrollments", value: "45", change: "Needs review", alert: true },
            { label: "Collection Rate", value: "94%", change: "Above target" },
          ].map((stat, i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className={`text-xs mt-1 ${stat.alert ? "text-destructive font-medium" : "text-green-600"}`}>
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Enrollments</CardTitle>
                <CardDescription>Latest student registrations</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                 <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input type="search" placeholder="Search students..." className="pl-9 w-[200px]" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student Name</TableHead>
                    <TableHead>Grade Level</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Tuition</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockStudents.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell>{student.grade}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Enrolled</Badge>
                      </TableCell>
                      <TableCell>
                        {student.tuitionBalance > 0 ? (
                          <span className="text-destructive font-medium">₱{student.tuitionBalance.toLocaleString()}</span>
                        ) : (
                          <span className="text-green-600 font-medium">Paid</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Edit Profile</DropdownMenuItem>
                            <DropdownMenuItem>Statement of Account</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow>
                    <TableCell className="font-medium">Miguel Torres</TableCell>
                    <TableCell>Grade 9</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">Pending</Badge>
                    </TableCell>
                    <TableCell>-</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline" className="h-8">Review</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Sarah Lim</TableCell>
                    <TableCell>Grade 12</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Enrolled</Badge>
                    </TableCell>
                    <TableCell>
                       <span className="text-destructive font-medium">₱5,000</span>
                    </TableCell>
                    <TableCell className="text-right">
                       <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full justify-start h-12 gap-3">
                <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center text-primary">
                  <UserPlus className="h-4 w-4" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-medium">Add New User</span>
                  <span className="text-xs text-muted-foreground">Student, Teacher, or Admin</span>
                </div>
              </Button>

              <Button variant="outline" className="w-full justify-start h-12 gap-3">
                <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center text-primary">
                  <Download className="h-4 w-4" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-medium">Generate Finance Report</span>
                  <span className="text-xs text-muted-foreground">Download Monthly Statement</span>
                </div>
              </Button>
              
               <div className="pt-6">
                <h4 className="text-sm font-medium mb-4">System Status</h4>
                <div className="space-y-3">
                   <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Database</span>
                    <span className="text-green-600 font-medium flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-green-600"></span> Online
                    </span>
                   </div>
                   <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Payment Gateway</span>
                    <span className="text-green-600 font-medium flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-green-600"></span> Active (Sandbox)
                    </span>
                   </div>
                   <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Last Backup</span>
                    <span>Today, 02:00 AM</span>
                   </div>
                </div>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

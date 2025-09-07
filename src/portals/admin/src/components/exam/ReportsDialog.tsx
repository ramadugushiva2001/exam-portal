import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { X, Building2, Calendar, User, Users, BookOpen } from 'lucide-react';

interface ReportsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  testName: string;
  testCode: string;
}

export const ReportsDialog: React.FC<ReportsDialogProps> = ({
  open,
  onOpenChange,
  testName,
  testCode
}) => {
  // Mock data for colleges where the exam has been assigned
  const assignedColleges = [
    {
      id: 1,
      collegeName: "MIT College of Engineering",
      assignedDate: "2024-01-15",
      assignedBy: "Admin",
      batch: "2024",
      branch: "CSE",
      section: "A",
      totalStudents: 45,
      attempted: 38,
      avgScore: 72
    },
    {
      id: 2,
      collegeName: "Delhi Technical University",
      assignedDate: "2024-01-18",
      assignedBy: "Dr. Priya Sharma",
      batch: "2025",
      branch: "ECE",
      section: "B",
      totalStudents: 42,
      attempted: 35,
      avgScore: 68
    },
    {
      id: 3,
      collegeName: "Chennai Institute of Technology",
      assignedDate: "2024-01-20",
      assignedBy: "Prof. Venkat",
      batch: "2024",
      branch: "IT",
      section: "A",
      totalStudents: 40,
      attempted: 32,
      avgScore: 75
    },
    {
      id: 4,
      collegeName: "Bangalore University",
      assignedDate: "2024-01-22",
      assignedBy: "Admin",
      batch: "2025",
      branch: "MECH",
      section: "C",
      totalStudents: 38,
      attempted: 28,
      avgScore: 65
    }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Test Reports: {testName}
          </DialogTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Test Code: {testCode}</span>
            <Badge variant="outline">{assignedColleges.length} Colleges</Badge>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Summary Cards */}
          <div className="grid grid-cols-4 gap-4">
            <div className="p-4 bg-primary/10 rounded-lg text-center">
              <div className="text-2xl font-bold text-primary">{assignedColleges.length}</div>
              <div className="text-sm text-muted-foreground">Total Colleges</div>
            </div>
            <div className="p-4 bg-success/10 rounded-lg text-center">
              <div className="text-2xl font-bold text-success">
                {assignedColleges.reduce((sum, college) => sum + college.totalStudents, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total Students</div>
            </div>
            <div className="p-4 bg-warning/10 rounded-lg text-center">
              <div className="text-2xl font-bold text-warning">
                {assignedColleges.reduce((sum, college) => sum + college.attempted, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total Attempts</div>
            </div>
            <div className="p-4 bg-info/10 rounded-lg text-center">
              <div className="text-2xl font-bold text-info">
                {Math.round(assignedColleges.reduce((sum, college) => sum + college.avgScore, 0) / assignedColleges.length)}%
              </div>
              <div className="text-sm text-muted-foreground">Overall Avg</div>
            </div>
          </div>

          {/* Colleges Table */}
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>College Name</TableHead>
                  <TableHead>Assigned Date</TableHead>
                  <TableHead>Assigned By</TableHead>
                  <TableHead>Batch</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead>Section</TableHead>
                  <TableHead className="text-center">Students</TableHead>
                  <TableHead className="text-center">Attempted</TableHead>
                  <TableHead className="text-center">Avg Score</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {assignedColleges.map((college) => (
                  <TableRow key={college.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{college.collegeName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        {new Date(college.assignedDate).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        {college.assignedBy}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{college.batch}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{college.branch}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{college.section}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        {college.totalStudents}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="font-medium">{college.attempted}</span>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge 
                        variant={college.avgScore >= 70 ? "default" : college.avgScore >= 50 ? "secondary" : "destructive"}
                      >
                        {college.avgScore}%
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
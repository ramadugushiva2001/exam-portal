import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Calendar, Users, BarChart3, Target, Building2, Brain } from 'lucide-react';

interface ViewTestsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  collegeName: string;
  selectedCategory?: string; // When provided, show only tests from this category
}

export const ViewTestsDialog: React.FC<ViewTestsDialogProps> = ({
  open,
  onOpenChange,
  collegeName,
  selectedCategory
}) => {
  // Mock data for tests assigned to the college
  const assignedTests = [
    {
      id: 1,
      testName: "Data Structures Assessment",
      testCode: "AST-001",
      category: "Assessment",
      dateAssigned: "2024-01-15",
      assignedTo: {
        batch: "2024",
        branch: "CSE",
        section: "A"
      },
      attempts: 38,
      totalStudents: 45,
      avgScore: 72,
      status: "Active"
    },
    {
      id: 2,
      testName: "TCS Mock Test",
      testCode: "MKT-002",
      category: "Mock",
      dateAssigned: "2024-01-18",
      assignedTo: {
        batch: "2025",
        branch: "ECE",
        section: "B"
      },
      attempts: 35,
      totalStudents: 42,
      avgScore: 68,
      status: "Completed"
    },
    {
      id: 3,
      testName: "Infosys Placement Test",
      testCode: "CMP-003",
      category: "Company-Specific",
      dateAssigned: "2024-01-20",
      assignedTo: {
        batch: "2024",
        branch: "IT",
        section: "A"
      },
      attempts: 32,
      totalStudents: 40,
      avgScore: 75,
      status: "Active"
    },
    {
      id: 4,
      testName: "Aptitude Practice Set",
      testCode: "PRC-004",
      category: "Practice",
      dateAssigned: "2024-01-22",
      assignedTo: {
        batch: "2025",
        branch: "MECH",
        section: "C"
      },
      attempts: 28,
      totalStudents: 38,
      avgScore: 65,
      status: "Active"
    },
    {
      id: 5,
      testName: "Algorithm Mock Test",
      testCode: "MKT-005",
      category: "Mock",
      dateAssigned: "2024-01-25",
      assignedTo: {
        batch: "2024",
        branch: "CSE",
        section: "B"
      },
      attempts: 40,
      totalStudents: 45,
      avgScore: 78,
      status: "Active"
    },
    {
      id: 6,
      testName: "Google Practice Set",
      testCode: "CMP-006",
      category: "Company-Specific",
      dateAssigned: "2024-01-28",
      assignedTo: {
        batch: "2025",
        branch: "IT",
        section: "A"
      },
      attempts: 30,
      totalStudents: 35,
      avgScore: 82,
      status: "Active"
    }
  ];

  const categories = ['Practice', 'Assessment', 'Mock', 'Company-Specific'];
  
  const getTestsByCategory = (category: string) => {
    return assignedTests.filter(test => test.category === category);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Assessment': return <Target className="h-4 w-4" />;
      case 'Mock': return <Brain className="h-4 w-4" />;
      case 'Company-Specific': return <Building2 className="h-4 w-4" />;
      case 'Practice': return <BookOpen className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Assessment': return 'bg-primary/10 text-primary border-primary/20';
      case 'Mock': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      case 'Company-Specific': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      case 'Practice': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  // Render test row for table format
  const renderTestRow = (test: any) => (
    <tr key={test.id} className="border-b hover:bg-muted/50">
      <td className="p-3 font-medium">{test.testName}</td>
      <td className="p-3">
        <Badge className={getCategoryColor(test.category)}>
          {getCategoryIcon(test.category)}
          <span className="ml-1">{test.category}</span>
        </Badge>
      </td>
      <td className="p-3">{new Date(test.dateAssigned).toLocaleDateString()}</td>
      <td className="p-3">
        <span className="font-mono text-sm">
          {test.assignedTo.batch} - {test.assignedTo.branch} - {test.assignedTo.section}
        </span>
      </td>
      <td className="p-3 text-center">
        <Badge variant="outline">{test.attempts}</Badge>
      </td>
    </tr>
  );

  const renderTestCard = (test: any) => (
    <Card key={test.id} className="hover:shadow-lg transition-shadow">
      <CardContent className="p-4 space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg">{test.testName}</h3>
            <Badge variant="outline" className="mt-1">
              {test.testCode}
            </Badge>
          </div>
          <div className="flex gap-2">
            <Badge className={getCategoryColor(test.category)}>
              {getCategoryIcon(test.category)}
              <span className="ml-1">{test.category}</span>
            </Badge>
            <Badge variant={test.status === 'Active' ? 'default' : 'secondary'}>
              {test.status}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>Assigned: {new Date(test.dateAssigned).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>{test.attempts}/{test.totalStudents} Attempts</span>
          </div>
        </div>

        <div className="bg-muted/50 rounded p-3">
          <div className="text-sm font-medium mb-2">Assigned To:</div>
          <div className="flex gap-2">
            <Badge variant="outline">Batch: {test.assignedTo.batch}</Badge>
            <Badge variant="outline">Branch: {test.assignedTo.branch}</Badge>
            <Badge variant="outline">Section: {test.assignedTo.section}</Badge>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Avg Score: </span>
            <Badge 
              variant={test.avgScore >= 70 ? "default" : test.avgScore >= 50 ? "secondary" : "destructive"}
            >
              {test.avgScore}%
            </Badge>
          </div>
          
          <div className="w-full max-w-[100px] bg-background rounded-full h-2 ml-4">
            <div 
              className="bg-primary h-2 rounded-full" 
              style={{ width: `${(test.attempts / test.totalStudents) * 100}%` }}
            ></div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  // Filter tests by selected category if provided
  const displayTests = selectedCategory ? getTestsByCategory(selectedCategory) : assignedTests;
  const isShowingAllCategories = !selectedCategory;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto [&>button]:hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {selectedCategory ? getCategoryIcon(selectedCategory) : <BookOpen className="h-5 w-5" />}
            {selectedCategory ? `${selectedCategory} Tests: ${collegeName}` : `Test Assignments: ${collegeName}`}
          </DialogTitle>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Badge variant="outline">{displayTests.length} Tests {selectedCategory ? `in ${selectedCategory}` : 'Assigned'}</Badge>
            </div>
            <Button variant="outline" onClick={() => onOpenChange(false)} className="ml-auto">
              Close
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {displayTests.length > 0 ? (
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="p-3 text-left font-semibold">Test Name</th>
                    <th className="p-3 text-left font-semibold">Category</th>
                    <th className="p-3 text-left font-semibold">Date Assigned</th>
                    <th className="p-3 text-left font-semibold">Assigned To (Batch - Branch - Section)</th>
                    <th className="p-3 text-center font-semibold">No. of Attempts</th>
                  </tr>
                </thead>
                <tbody>
                  {displayTests.map(renderTestRow)}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No {selectedCategory ? selectedCategory.toLowerCase() : ''} tests assigned to this college.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  Calculator, 
  Brain, 
  MessageSquare, 
  Code, 
  Wrench,
  Eye,
  Edit,
  Users,
  Clock,
  BarChart3,
  FileText,
  Award,
  BookOpen,
  Trash2
} from 'lucide-react';
import { TestAssignmentDialog } from './TestAssignmentDialog';
import { ReportsDialog } from './ReportsDialog';
import { EditExamDialog } from './EditExamDialog';
import { RemoveTestDialog } from './RemoveTestDialog';
import { useToast } from '@/hooks/use-toast';

interface AssessmentTestsProps {
  searchTerm: string;
}

export const AssessmentTests: React.FC<AssessmentTestsProps> = ({ searchTerm }) => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showQuestions, setShowQuestions] = useState(false);
  const [assignmentDialog, setAssignmentDialog] = useState({ open: false, testName: '' });
  const [reportsDialog, setReportsDialog] = useState({ open: false, testName: '', testCode: '' });
  const [editDialog, setEditDialog] = useState({ open: false, exam: null });
  const [removeDialog, setRemoveDialog] = useState({ open: false, testName: '', testId: '' });
  const { toast } = useToast();

  const assessmentTests = [
    { 
      id: 1, 
      testCode: 'AST001',
      name: 'Quantitative Aptitude Assessment', 
      type: 'Mixed', 
      duration: 60, 
      totalQuestions: 50,
      maxAttempts: 2,
      passingScore: 70,
      assigned: 12,
      completed: 8
    },
    { 
      id: 2, 
      testCode: 'AST002',
      name: 'Logical & Analytical Assessment', 
      type: 'Mixed', 
      duration: 90, 
      totalQuestions: 60,
      maxAttempts: 1,
      passingScore: 75,
      assigned: 15,
      completed: 10
    },
    { 
      id: 3, 
      testCode: 'AST003',
      name: 'English Proficiency Test', 
      type: 'MCQ', 
      duration: 75, 
      totalQuestions: 45,
      maxAttempts: 2,
      passingScore: 65,
      assigned: 20,
      completed: 18
    },
    { 
      id: 4, 
      testCode: 'AST004',
      name: 'Programming Concepts Assessment', 
      type: 'Mixed', 
      duration: 120, 
      totalQuestions: 35,
      maxAttempts: 1,
      passingScore: 80,
      assigned: 6,
      completed: 4
    },
    { 
      id: 5, 
      testCode: 'AST005',
      name: 'Basic Math Skills Test', 
      type: 'MCQ', 
      duration: 45, 
      totalQuestions: 40,
      maxAttempts: 3,
      passingScore: 60,
      assigned: 8,
      completed: 6
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'MCQ': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'Subjective': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      case 'Mixed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const filteredTests = assessmentTests.filter(test =>
    test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.testCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const mockQuestions = [
    { id: 1, question: "What is 15% of 240?", type: "MCQ", options: ["30", "36", "40", "45"], correct: "36" },
    { id: 2, question: "If a = 3 and b = 4, what is a² + b²?", type: "MCQ", options: ["12", "25", "49", "7"], correct: "25" },
    { id: 3, question: "Solve: (2x + 3) = 15", type: "Short Answer", answer: "x = 6" }
  ];

  const handleViewDetails = (test: any) => {
    setSelectedTopic(test);
    setShowQuestions(true);
    toast({
      title: "Question List",
      description: `Showing ${test.totalQuestions} questions for ${test.name}`,
    });
  };

  const handleEdit = (test: any) => {
    setEditDialog({ open: true, exam: test });
  };

  const handleExamUpdated = () => {
    toast({
      title: "Test Updated",
      description: "Test has been updated successfully.",
    });
  };

  const handleAssign = (test: any) => {
    setAssignmentDialog({ open: true, testName: test.name });
    toast({
      title: "Assignment Options",
      description: `Select college, batch, branch, year, and section for ${test.name}`,
    });
  };

  const handleReports = (test: any) => {
    setReportsDialog({ open: true, testName: test.name, testCode: test.testCode });
    toast({
      title: "Test Reports",
      description: `Showing assignment reports for ${test.name}`,
    });
  };

  const handleMoveToExamManagement = (test: any) => {
    toast({
      title: "Test Moved",
      description: `${test.name} (${test.testCode}) has been moved to Exam Management`,
    });
  };

  const handleRemoveTest = (test: any) => {
    setRemoveDialog({ open: true, testName: test.name, testId: test.id.toString() });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTests.map((test) => (
          <Card key={test.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{test.name}</CardTitle>
                  <Badge variant="outline" className="mt-1">Test Code: {test.testCode}</Badge>
                </div>
                <div className="flex gap-2">
                  <Badge className={getTypeColor(test.type)}>
                    {test.type}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  {test.totalQuestions} Questions
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  {test.duration} mins
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-muted-foreground" />
                  {test.passingScore}% Pass
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  Max {test.maxAttempts} Attempts
                </div>
              </div>

              <div className="bg-muted/50 rounded p-3">
                <div className="flex justify-between text-sm">
                  <span>Assigned: {test.assigned}</span>
                  <span>Completed: {test.completed}</span>
                </div>
                <div className="w-full bg-background rounded-full h-2 mt-2">
                  <div 
                    className="bg-primary h-2 rounded-full" 
                    style={{ width: `${(test.completed / test.assigned) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1" onClick={() => handleViewDetails(test)}>
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleEdit(test)}>
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={() => handleRemoveTest(test)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1" onClick={() => handleAssign(test)}>
                    <BookOpen className="h-4 w-4 mr-1" />
                    Assign
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1" onClick={() => handleReports(test)}>
                    <BarChart3 className="h-4 w-4 mr-1" />
                    Reports
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Questions Detail Dialog */}
      <Dialog open={showQuestions} onOpenChange={setShowQuestions}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {selectedTopic?.name} - Questions
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold">{selectedTopic?.totalQuestions}</div>
                <div className="text-sm text-muted-foreground">Total Questions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{selectedTopic?.duration}min</div>
                <div className="text-sm text-muted-foreground">Duration</div>
              </div>
              <div className="text-center">
                <Badge className={selectedTopic ? getTypeColor(selectedTopic.type) : ''}>
                  {selectedTopic?.type}
                </Badge>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Sample Questions:</h3>
              {mockQuestions.map((question, index) => (
                <Card key={question.id} className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <span className="font-medium">Q{index + 1}. {question.question}</span>
                      <Badge variant="outline">{question.type}</Badge>
                    </div>
                    {question.type === 'MCQ' && question.options && (
                      <div className="grid grid-cols-2 gap-2 ml-4">
                        {question.options.map((option, idx) => (
                          <div key={idx} className={`p-2 rounded border ${option === question.correct ? 'bg-green-50 border-green-200' : 'bg-gray-50'}`}>
                            {String.fromCharCode(65 + idx)}. {option}
                            {option === question.correct && <span className="text-green-600 ml-2">✓</span>}
                          </div>
                        ))}
                      </div>
                    )}
                    {question.type === 'Short Answer' && (
                      <div className="ml-4 p-2 bg-blue-50 border border-blue-200 rounded">
                        <strong>Answer:</strong> {question.answer}
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Test Assignment Dialog */}
      <TestAssignmentDialog
        open={assignmentDialog.open}
        onOpenChange={(open) => setAssignmentDialog(prev => ({ ...prev, open }))}
        testName={assignmentDialog.testName}
      />

      {/* Reports Dialog */}
      <ReportsDialog
        open={reportsDialog.open}
        onOpenChange={(open) => setReportsDialog(prev => ({ ...prev, open }))}
        testName={reportsDialog.testName}
        testCode={reportsDialog.testCode}
      />

      {/* Edit Exam Dialog */}
      {editDialog.exam && (
        <EditExamDialog
          exam={editDialog.exam}
          open={editDialog.open}
          onOpenChange={(open) => setEditDialog(prev => ({ ...prev, open }))}
          onExamUpdated={handleExamUpdated}
        />
      )}

      {/* Remove Test Dialog */}
      <RemoveTestDialog
        open={removeDialog.open}
        onOpenChange={(open) => setRemoveDialog(prev => ({ ...prev, open }))}
        testName={removeDialog.testName}
        testId={removeDialog.testId}
      />
    </div>
  );
};

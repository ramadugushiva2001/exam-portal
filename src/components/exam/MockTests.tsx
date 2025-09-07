import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  Eye,
  Edit,
  Users,
  Clock,
  BarChart3,
  FileText,
  Award,
  BookOpen,
  Trash2,
  Upload
} from 'lucide-react';
import { TestAssignmentDialog } from './TestAssignmentDialog';
import { ReportsDialog } from './ReportsDialog';
import { EditExamDialog } from './EditExamDialog';
import { RemoveTestDialog } from './RemoveTestDialog';
import { UploadTestToExamDialog } from '../common/UploadTestToExamDialog';
import { useToast } from '@/hooks/use-toast';

interface MockTestsProps {
  searchTerm: string;
}

export const MockTests: React.FC<MockTestsProps> = ({ searchTerm }) => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showQuestions, setShowQuestions] = useState(false);
  const [assignmentDialog, setAssignmentDialog] = useState({ open: false, testName: '' });
  const [reportsDialog, setReportsDialog] = useState({ open: false, testName: '', testCode: '' });
  const [editDialog, setEditDialog] = useState({ open: false, exam: null });
  const [removeDialog, setRemoveDialog] = useState({ open: false, testName: '', testId: '' });
  const [uploadDialog, setUploadDialog] = useState({ open: false, fileName: '' });
  const { toast } = useToast();

  const mockTests = [
    {
      id: 1,
      testCode: 'MKT001',
      name: 'Full Stack Developer Mock Test',
      pattern: 'Comprehensive',
      duration: 180,
      totalQuestions: 80,
      sections: ['Coding', 'Technical MCQ', 'System Design'],
      difficulty: 'Hard',
      assigned: 25,
      completed: 18,
      avgScore: 72,
      status: 'Active',
      createdBy: 'Admin',
      dateCreated: '2024-01-15'
    },
    {
      id: 2,
      testCode: 'MKT002',
      name: 'Data Science Mock Exam',
      pattern: 'Technical + Analytics',
      duration: 150,
      totalQuestions: 70,
      sections: ['Python', 'Statistics', 'Machine Learning'],
      difficulty: 'Hard',
      assigned: 30,
      completed: 22,
      avgScore: 68,
      status: 'Active',
      createdBy: 'Tech Lead',
      dateCreated: '2024-01-10'
    },
    {
      id: 3,
      testCode: 'MKT003',
      name: 'Frontend Developer Assessment',
      pattern: 'Practical + Theory',
      duration: 120,
      totalQuestions: 60,
      sections: ['JavaScript', 'React', 'CSS', 'HTML'],
      difficulty: 'Medium',
      assigned: 20,
      completed: 15,
      avgScore: 75,
      status: 'Active',
      createdBy: 'Senior Dev',
      dateCreated: '2024-01-08'
    },
    {
      id: 4,
      testCode: 'MKT004',
      name: 'DevOps Engineer Mock Test',
      pattern: 'Scenario-based',
      duration: 135,
      totalQuestions: 55,
      sections: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
      difficulty: 'Hard',
      assigned: 18,
      completed: 14,
      avgScore: 70,
      status: 'Active',
      createdBy: 'DevOps Lead',
      dateCreated: '2024-01-05'
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-success/10 text-success border-success/20';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'Hard': return 'bg-error/10 text-error border-error/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const filteredTests = mockTests.filter(test =>
    test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.testCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const mockQuestions = [
    { id: 1, question: "Implement a binary search algorithm", type: "Coding", difficulty: "Medium" },
    { id: 2, question: "What is the time complexity of merge sort?", type: "MCQ", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], correct: "O(n log n)" },
    { id: 3, question: "Design a scalable chat application architecture", type: "System Design", answer: "Microservices with WebSocket, Redis, and load balancer" }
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

  const handleUploadTest = (test: any) => {
    setUploadDialog({ open: true, fileName: test.name });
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
                  <p className="text-sm text-muted-foreground mt-1">{test.pattern}</p>
                </div>
                <div className="flex gap-2">
                  <Badge className={getDifficultyColor(test.difficulty)}>
                    {test.difficulty}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  {test.duration} mins
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  {test.totalQuestions} Questions
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  {test.assigned} Assigned
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-muted-foreground" />
                  {test.avgScore}% Avg
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-medium">Test Sections:</h4>
                <div className="flex flex-wrap gap-1">
                  {test.sections.map((section, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {section}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="bg-muted/50 rounded p-3">
                <div className="flex justify-between text-sm mb-2">
                  <span>Progress</span>
                  <span>{test.completed}/{test.assigned} completed</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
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
                <Badge className={selectedTopic ? getDifficultyColor(selectedTopic.difficulty) : ''}>
                  {selectedTopic?.difficulty}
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
                          <div key={idx} className={`p-2 rounded border ${option === question.correct ? 'bg-success/10 border-success/20 text-success' : 'bg-muted'}`}>
                            {String.fromCharCode(65 + idx)}. {option}
                            {option === question.correct && <span className="text-success ml-2">✓</span>}
                          </div>
                        ))}
                      </div>
                    )}
                    {question.type === 'System Design' && (
                      <div className="ml-4 p-2 bg-primary/10 border border-primary/20 rounded">
                        <strong>Sample Answer:</strong> {question.answer}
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

      {/* Upload Test Dialog */}
      <UploadTestToExamDialog
        open={uploadDialog.open}
        onOpenChange={(open) => setUploadDialog(prev => ({ ...prev, open }))}
        fileName={uploadDialog.fileName}
      />
    </div>
  );
};
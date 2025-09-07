
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  Building2,
  Eye,
  Edit,
  Users,
  Clock,
  BarChart3,
  FileText,
  Award,
  Star,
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

interface CompanySpecificExamsProps {
  searchTerm: string;
}

export const CompanySpecificExams: React.FC<CompanySpecificExamsProps> = ({ searchTerm }) => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showQuestions, setShowQuestions] = useState(false);
  const [assignmentDialog, setAssignmentDialog] = useState({ open: false, testName: '' });
  const [reportsDialog, setReportsDialog] = useState({ open: false, testName: '', testCode: '' });
  const [editDialog, setEditDialog] = useState({ open: false, exam: null });
  const [removeDialog, setRemoveDialog] = useState({ open: false, testName: '', testId: '' });
  const [uploadDialog, setUploadDialog] = useState({ open: false, fileName: '' });
  const { toast } = useToast();

  const companySpecificTests = [
    {
      id: 1,
      testCode: 'CST001',
      name: 'Infosys Aptitude Test',
      pattern: 'Aptitude + Technical',
      duration: 95,
      sections: ['Quantitative', 'Logical', 'Verbal', 'Technical'],
      difficulty: 'Medium',
      assigned: 25,
      completed: 18,
      avgScore: 72
    },
    {
      id: 2,
      testCode: 'CST002',
      name: 'TCS National Qualifier Test',
      pattern: 'Aptitude + Programming',
      duration: 90,
      sections: ['Quantitative', 'Reasoning', 'Programming Logic'],
      difficulty: 'Medium',
      assigned: 30,
      completed: 22,
      avgScore: 68
    },
    {
      id: 3,
      testCode: 'CST003',
      name: 'Accenture Cognitive Assessment',
      pattern: 'Cognitive + Technical',
      duration: 75,
      sections: ['Abstract Reasoning', 'Critical Thinking', 'Technical'],
      difficulty: 'Medium',
      assigned: 20,
      completed: 15,
      avgScore: 70
    },
    {
      id: 4,
      testCode: 'CST004',
      name: 'Tech Mahindra Assessment',
      pattern: 'Technical + HR',
      duration: 85,
      sections: ['Technical Knowledge', 'Communication', 'Personality'],
      difficulty: 'Medium',
      assigned: 18,
      completed: 14,
      avgScore: 74
    },
    {
      id: 5,
      testCode: 'CST005',
      name: 'Wipro WILP Test',
      pattern: 'Comprehensive',
      duration: 120,
      sections: ['Quantitative', 'Verbal', 'Logical', 'Technical', 'Essay'],
      difficulty: 'Hard',
      assigned: 15,
      completed: 10,
      avgScore: 69
    },
    {
      id: 6,
      testCode: 'CST006',
      name: 'Infosys Programming Round',
      pattern: 'Coding',
      duration: 60,
      sections: ['Problem Solving', 'Code Optimization'],
      difficulty: 'Hard',
      assigned: 12,
      completed: 8,
      avgScore: 65
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'Hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const filteredTests = companySpecificTests.filter(test =>
    test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.testCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const mockQuestions = [
    { id: 1, question: "What is 15% of 240?", type: "MCQ", options: ["30", "36", "40", "45"], correct: "36" },
    { id: 2, question: "If a = 3 and b = 4, what is a² + b²?", type: "MCQ", options: ["12", "25", "49", "7"], correct: "25" },
    { id: 3, question: "Solve: (2x + 3) = 15", type: "Short Answer", answer: "x = 6" }
  ];

  const handleViewDetails = (exam: any) => {
    setSelectedTopic(exam);
    setShowQuestions(true);
    toast({
      title: "Question List",
      description: `Showing questions for ${exam.name}`,
    });
  };

  const handleEdit = (exam: any) => {
    setEditDialog({ open: true, exam });
  };

  const handleExamUpdated = () => {
    toast({
      title: "Test Updated", 
      description: "Test has been updated successfully.",
    });
  };

  const handleAssign = (exam: any) => {
    setAssignmentDialog({ open: true, testName: exam.name });
    toast({
      title: "Assignment Options",
      description: `Select college, batch, branch, year, and section for ${exam.name}`,
    });
  };

  const handleReports = (exam: any) => {
    setReportsDialog({ open: true, testName: exam.name, testCode: exam.testCode });
    toast({
      title: "Test Reports",
      description: `Showing assignment reports for ${exam.name}`,
    });
  };

  const handleMoveToExamManagement = (exam: any) => {
    toast({
      title: "Test Moved",
      description: `${exam.name} (${exam.testCode}) has been moved to Exam Management`,
    });
  };

  const handleRemoveTest = (exam: any) => {
    setRemoveDialog({ open: true, testName: exam.name, testId: exam.id.toString() });
  };

  const handleUploadTest = (exam: any) => {
    setUploadDialog({ open: true, fileName: exam.name });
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
                  {test.sections.length} Sections
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  {test.assigned} Assigned
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-muted-foreground" />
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
                <div className="text-2xl font-bold">{selectedTopic?.sections?.reduce((acc, s) => acc + (s.questions || 10), 0) || 0}</div>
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

      {/* Upload Test Dialog */}
      <UploadTestToExamDialog
        open={uploadDialog.open}
        onOpenChange={(open) => setUploadDialog(prev => ({ ...prev, open }))}
        fileName={uploadDialog.fileName}
      />
    </div>
  );
};

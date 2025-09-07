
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
  BookOpen,
  Trash2
} from 'lucide-react';
import { TestAssignmentDialog } from './TestAssignmentDialog';
import { ReportsDialog } from './ReportsDialog';
import { EditExamDialog } from './EditExamDialog';
import { ViewExamDialog } from './ViewExamDialog';
import { RemoveTestDialog } from './RemoveTestDialog';
import { useToast } from '@/hooks/use-toast';

interface PracticeExamsProps {
  searchTerm: string;
}

export const PracticeExams: React.FC<PracticeExamsProps> = ({ searchTerm }) => {
  const [selectedSubject, setSelectedSubject] = useState('arithmetic');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showQuestions, setShowQuestions] = useState(false);
  const [assignmentDialog, setAssignmentDialog] = useState({ open: false, testName: '' });
  const [reportsDialog, setReportsDialog] = useState({ open: false, testName: '', testCode: '' });
  const [editDialog, setEditDialog] = useState({ open: false, exam: null });
  const [removeDialog, setRemoveDialog] = useState({ open: false, testName: '', testId: '' });
  const [viewExam, setViewExam] = useState(null);
  const [editExam, setEditExam] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const { toast } = useToast();

  const subjects = [
    { id: 'arithmetic', name: 'Arithmetic', icon: Calculator },
    { id: 'reasoning', name: 'Reasoning', icon: Brain },
    { id: 'verbal', name: 'Verbal', icon: MessageSquare },
    { id: 'technical', name: 'Technical', icon: Wrench },
    { id: 'coding', name: 'Coding', icon: Code }
  ];

  const mockTopics = {
    arithmetic: [
      { id: 1, name: 'Basic Mathematics', totalQuestions: 50, difficulty: 'Easy', timeLimit: 30, attempts: 245 },
      { id: 2, name: 'Percentages & Ratios', totalQuestions: 40, difficulty: 'Medium', timeLimit: 25, attempts: 189 },
      { id: 3, name: 'Data Interpretation', totalQuestions: 35, difficulty: 'Hard', timeLimit: 45, attempts: 156 }
    ],
    reasoning: [
      { id: 4, name: 'Logical Reasoning', totalQuestions: 45, difficulty: 'Medium', timeLimit: 35, attempts: 198 },
      { id: 5, name: 'Analytical Reasoning', totalQuestions: 30, difficulty: 'Hard', timeLimit: 40, attempts: 134 }
    ],
    verbal: [
      { id: 6, name: 'Reading Comprehension', totalQuestions: 25, difficulty: 'Medium', timeLimit: 30, attempts: 167 },
      { id: 7, name: 'Grammar & Vocabulary', totalQuestions: 60, difficulty: 'Easy', timeLimit: 25, attempts: 223 }
    ],
    technical: [
      { id: 8, name: 'Programming Fundamentals', totalQuestions: 40, difficulty: 'Medium', timeLimit: 45, attempts: 145 },
      { id: 9, name: 'Data Structures', totalQuestions: 35, difficulty: 'Hard', timeLimit: 50, attempts: 98 }
    ],
    coding: [
      { id: 10, name: 'Algorithm Problems', totalQuestions: 20, difficulty: 'Hard', timeLimit: 60, attempts: 87 },
      { id: 11, name: 'Basic Programming', totalQuestions: 25, difficulty: 'Easy', timeLimit: 40, attempts: 156 }
    ]
  };

  const mockQuestions = [
    { id: 1, question: "What is 15% of 240?", type: "MCQ", options: ["30", "36", "40", "45"], correct: "36" },
    { id: 2, question: "If a = 3 and b = 4, what is a² + b²?", type: "MCQ", options: ["12", "25", "49", "7"], correct: "25" },
    { id: 3, question: "Solve: (2x + 3) = 15", type: "Short Answer", answer: "x = 6" }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'Hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const filteredTopics = mockTopics[selectedSubject as keyof typeof mockTopics]?.filter(topic =>
    topic.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleViewDetails = (topic: any) => {
    setSelectedTopic(topic);
    setShowQuestions(true);
    toast({
      title: "Question List",
      description: `Showing ${topic.totalQuestions} questions for ${topic.name}`,
    });
  };

  const handleEdit = (topic: any) => {
    setEditDialog({ open: true, exam: topic });
  };

  const handleExamUpdated = () => {
    toast({
      title: "Test Updated",
      description: "Test has been updated successfully.",
    });
  };

  const handleAssign = (topic: any) => {
    setAssignmentDialog({ open: true, testName: topic.name });
    toast({
      title: "Assignment Options",
      description: `Select college, batch, branch, year, and section for ${topic.name}`,
    });
  };

  const handleReports = (topic: any) => {
    setReportsDialog({ open: true, testName: topic.name, testCode: `PRC-${topic.id.toString().padStart(3, '0')}` });
    toast({
      title: "Test Reports",
      description: `Viewing college assignments for ${topic.name}`,
    });
  };

  const handleRemoveTest = (topic: any) => {
    setRemoveDialog({ open: true, testName: topic.name, testId: topic.id.toString() });
  };

  return (
    <div className="space-y-6">
      <Tabs value={selectedSubject} onValueChange={setSelectedSubject}>
        <TabsList className="grid w-full grid-cols-5">
          {subjects.map((subject) => (
            <TabsTrigger key={subject.id} value={subject.id} className="flex items-center gap-2">
              <subject.icon className="h-4 w-4" />
              {subject.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {subjects.map((subject) => (
          <TabsContent key={subject.id} value={subject.id}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTopics.map((topic) => (
                <Card key={topic.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg">{topic.name}</CardTitle>
                      <Badge className={getDifficultyColor(topic.difficulty)}>
                        {topic.difficulty}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                        {topic.totalQuestions} Questions
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        {topic.timeLimit} mins
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        {topic.attempts} Attempts
                      </div>
                      <div className="flex items-center gap-2">
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                        Analytics
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="flex-1" 
                          onClick={() => {
                            setViewExam(topic);
                            setViewDialogOpen(true);
                          }}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => {
                            setEditExam(topic);
                            setEditDialogOpen(true);
                          }}
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => handleRemoveTest(topic)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1" onClick={() => handleAssign(topic)}>
                          <BookOpen className="h-4 w-4 mr-1" />
                          Assign
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1" onClick={() => handleReports(topic)}>
                          <BarChart3 className="h-4 w-4 mr-1" />
                          Reports
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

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
                <div className="text-2xl font-bold">{selectedTopic?.timeLimit}min</div>
                <div className="text-sm text-muted-foreground">Time Limit</div>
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
      
      {/* View Exam Dialog */}
      <ViewExamDialog
        exam={viewExam}
        open={viewDialogOpen}
        onOpenChange={setViewDialogOpen}
      />
      
      {/* Edit Exam Dialog */}
      <EditExamDialog
        exam={editExam}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        onExamUpdated={() => {
          toast({
            title: "Test Updated", 
            description: "Test has been updated successfully.",
          });
        }}
      />
    </div>
  );
};

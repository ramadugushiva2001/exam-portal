import React from 'react';
import { X, Clock, Users, BookOpen, Target } from 'lucide-react';

interface Question {
  id: string;
  content: string;
  type: 'mcq' | 'subjective';
  options?: string[];
  correctAnswer?: string;
  marks: number;
}

interface Test {
  id: string;
  title: string;
  subject: string;
  type: string;
  difficulty: string;
  duration: number;
  questions: number;
  maxMarks: number;
  description?: string;
  instructions?: string;
  labName?: string;
  className?: string;
  assignedBy?: string;
}

interface ViewTestModalProps {
  test: Test;
  isOpen: boolean;
  onClose: () => void;
  readOnly?: boolean;
}

const ViewTestModal: React.FC<ViewTestModalProps> = ({
  test,
  isOpen,
  onClose,
  readOnly = false
}) => {
  if (!isOpen) return null;

  // Mock questions data for demonstration
  const mockQuestions: Question[] = [
    {
      id: '1',
      content: 'What is the time complexity of bubble sort in the worst case?',
      type: 'mcq',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2^n)'],
      correctAnswer: 'O(n²)',
      marks: 2
    },
    {
      id: '2',
      content: 'Explain the concept of polymorphism in object-oriented programming with examples.',
      type: 'subjective',
      marks: 5
    },
    {
      id: '3',
      content: 'Which of the following is a non-relational database?',
      type: 'mcq',
      options: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle'],
      correctAnswer: 'MongoDB',
      marks: 2
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-bold text-foreground">{test.title}</h2>
            <p className="text-muted-foreground">
              {readOnly ? 'Read-only view - Test assigned by Admin' : 'Test details and questions'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {/* Test Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-muted/30 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Subject</span>
              </div>
              <p className="font-semibold text-foreground">{test.subject}</p>
            </div>
            
            <div className="bg-muted/30 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Duration</span>
              </div>
              <p className="font-semibold text-foreground">{test.duration} minutes</p>
            </div>
            
            <div className="bg-muted/30 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Difficulty</span>
              </div>
              <p className="font-semibold text-foreground">{test.difficulty}</p>
            </div>
            
            <div className="bg-muted/30 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Type</span>
              </div>
              <p className="font-semibold text-foreground capitalize">{test.type}</p>
            </div>
          </div>

          {/* Test Description */}
          {test.description && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">Description</h3>
              <p className="text-muted-foreground bg-muted/30 p-4 rounded-lg">
                {test.description}
              </p>
            </div>
          )}

          {/* Test Instructions */}
          {test.instructions && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">Instructions</h3>
              <p className="text-muted-foreground bg-muted/30 p-4 rounded-lg">
                {test.instructions}
              </p>
            </div>
          )}

          {/* Questions */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Questions ({mockQuestions.length})</h3>
            
            {mockQuestions.map((question, index) => (
              <div key={question.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-medium text-foreground">
                    Question {index + 1}
                  </h4>
                  <div className="flex items-center gap-2 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      question.type === 'mcq' 
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    }`}>
                      {question.type === 'mcq' ? 'Multiple Choice' : 'Subjective'}
                    </span>
                    <span className="text-muted-foreground">
                      {question.marks} {question.marks === 1 ? 'mark' : 'marks'}
                    </span>
                  </div>
                </div>
                
                <p className="text-foreground mb-3">{question.content}</p>
                
                {question.type === 'mcq' && question.options && (
                  <div className="space-y-2">
                    {question.options.map((option, optionIndex) => (
                      <div
                        key={optionIndex}
                        className={`p-2 rounded border ${
                          option === question.correctAnswer
                            ? 'bg-success/10 border-success text-success-foreground'
                            : 'bg-muted/30 border-border'
                        }`}
                      >
                        <span className="font-medium mr-2">
                          {String.fromCharCode(65 + optionIndex)}.
                        </span>
                        {option}
                        {option === question.correctAnswer && (
                          <span className="ml-2 text-xs font-medium text-success">
                            (Correct Answer)
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-6 p-4 bg-muted/30 rounded-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">{mockQuestions.length}</p>
                <p className="text-sm text-muted-foreground">Total Questions</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">
                  {mockQuestions.reduce((sum, q) => sum + q.marks, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Total Marks</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">
                  {mockQuestions.filter(q => q.type === 'mcq').length}
                </p>
                <p className="text-sm text-muted-foreground">MCQ Questions</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">
                  {mockQuestions.filter(q => q.type === 'subjective').length}
                </p>
                <p className="text-sm text-muted-foreground">Subjective Questions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end p-6 border-t border-border">
          <button
            onClick={onClose}
            className="btn-academic-secondary"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewTestModal;
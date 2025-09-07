import React, { useState } from 'react';
import { CheckCircle, Clock, Eye, Star, ArrowRight, ArrowLeft, Save, ArrowLeft as BackIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Progress } from '../components/ui/progress';
import ViewEvaluationModal from '../components/ViewEvaluationModal';

interface Question {
  id: string;
  content: string;
  maxMarks: number;
}

interface StudentAnswer {
  questionId: string;
  answer: string;
  marksAwarded?: number;
  feedback?: string;
}

interface EvaluationData {
  id: string;
  testId: string;
  testTitle: string;
  studentName: string;
  studentId: string;
  rollNumber: string;
  submittedAt: string;
  type: 'subjective' | 'mcq';
  status: 'pending' | 'evaluated';
  progress: number;
  questions: Question[];
  answers: StudentAnswer[];
}

const Evaluation: React.FC = () => {
  const { tests } = useApp();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [currentEvaluation, setCurrentEvaluation] = useState<EvaluationData | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluatedStudents, setEvaluatedStudents] = useState<string[]>([]);
  const [viewEvaluationModal, setViewEvaluationModal] = useState<{ isOpen: boolean; evaluation: any }>({
    isOpen: false,
    evaluation: null
  });

  // Mock evaluation data
  const evaluations: EvaluationData[] = [
    {
      id: '1',
      testId: '1',
      testTitle: 'Data Structures Fundamentals',
      studentName: 'John Smith',
      studentId: 'CS2023001',
      rollNumber: 'CS2023001',
      submittedAt: '2024-01-15 14:30',
      type: 'subjective',
      status: 'pending',
      progress: 0,
      questions: [
        { id: 'q1', content: 'Explain the concept of linked lists and their advantages over arrays.', maxMarks: 10 },
        { id: 'q2', content: 'Implement a binary search algorithm in your preferred programming language.', maxMarks: 15 },
        { id: 'q3', content: 'What are the time complexities of different sorting algorithms?', maxMarks: 10 }
      ],
      answers: [
        { questionId: 'q1', answer: 'Linked lists are dynamic data structures where elements are stored in nodes. Each node contains data and a pointer to the next node. Advantages include dynamic size allocation and efficient insertion/deletion.' },
        { questionId: 'q2', answer: 'def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1' },
        { questionId: 'q3', answer: 'Bubble Sort: O(n²), Quick Sort: O(n log n) average, Merge Sort: O(n log n), Selection Sort: O(n²)' }
      ]
    },
    {
      id: '2',
      testId: '2',
      testTitle: 'Database Lab Assessment',
      studentName: 'Emily Davis',
      studentId: 'CS2023002',
      rollNumber: 'CS2023002',
      submittedAt: '2024-01-15 15:45',
      type: 'mcq',
      status: 'evaluated',
      progress: 85,
      questions: [],
      answers: []
    },
    {
      id: '3',
      testId: '3',
      testTitle: 'Web Development Project',
      studentName: 'Mike Johnson',
      studentId: 'CS2023003',
      rollNumber: 'CS2023003',
      submittedAt: '2024-01-16 10:20',
      type: 'subjective',
      status: 'pending',
      progress: 0,
      questions: [],
      answers: []
    }
  ];

  const filteredEvaluations = evaluations.filter(evaluation => {
    if (filter === 'all') return true;
    return evaluation.status === filter;
  });

  const handleEvaluate = (evaluation: EvaluationData) => {
    setCurrentEvaluation(evaluation);
    setCurrentQuestionIndex(0);
    setIsEvaluating(true);
  };

  const handleMarksChange = (marks: number) => {
    if (!currentEvaluation) return;
    
    const updatedAnswers = [...currentEvaluation.answers];
    updatedAnswers[currentQuestionIndex] = {
      ...updatedAnswers[currentQuestionIndex],
      marksAwarded: marks
    };
    
    setCurrentEvaluation({
      ...currentEvaluation,
      answers: updatedAnswers
    });
  };

  const handleFeedbackChange = (feedback: string) => {
    if (!currentEvaluation) return;
    
    const updatedAnswers = [...currentEvaluation.answers];
    updatedAnswers[currentQuestionIndex] = {
      ...updatedAnswers[currentQuestionIndex],
      feedback
    };
    
    setCurrentEvaluation({
      ...currentEvaluation,
      answers: updatedAnswers
    });
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < currentEvaluation!.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const isLastQuestion = currentQuestionIndex === (currentEvaluation?.questions.length || 0) - 1;
  const totalMarks = currentEvaluation?.answers.reduce((sum, answer) => sum + (answer.marksAwarded || 0), 0) || 0;
  const maxMarks = currentEvaluation?.questions.reduce((sum, question) => sum + question.maxMarks, 0) || 1;

  const submitEvaluation = () => {
    if (!currentEvaluation) return;
    
    // Calculate progress based on marks awarded
    const totalMarksAwarded = currentEvaluation.answers.reduce((sum, answer) => sum + (answer.marksAwarded || 0), 0);
    const totalMaxMarks = currentEvaluation.questions.reduce((sum, question) => sum + question.maxMarks, 0);
    const calculatedProgress = Math.round((totalMarksAwarded / totalMaxMarks) * 100);
    
    console.log('Submitting evaluation:', currentEvaluation);
    
    // Update the evaluation status in the list to "evaluated"
    const evaluationIndex = evaluations.findIndex(e => e.id === currentEvaluation?.id);
    if (evaluationIndex !== -1) {
      evaluations[evaluationIndex].status = 'evaluated';
      evaluations[evaluationIndex].progress = calculatedProgress;
      evaluations[evaluationIndex].answers = [...currentEvaluation.answers];
      // Add to evaluated students list
      if (currentEvaluation?.id) {
        setEvaluatedStudents(prev => [...prev, currentEvaluation.id]);
      }
    }
    
    setIsEvaluating(false);
    setCurrentEvaluation(null);
  };

  const handleViewEvaluation = (evaluationId: string) => {
    const evaluation = evaluations.find(e => e.id === evaluationId);
    if (evaluation && evaluation.status === 'evaluated') {
      const evaluationDetails = {
        id: evaluation.id,
        testTitle: evaluation.testTitle,
        studentName: evaluation.studentName,
        rollNumber: evaluation.rollNumber,
        questions: evaluation.questions.map((q, index) => ({
          id: q.id,
          content: q.content,
          maxMarks: q.maxMarks,
          marksAwarded: evaluation.answers[index]?.marksAwarded || 0,
          feedback: evaluation.answers[index]?.feedback
        })),
        totalMarks: evaluation.answers.reduce((sum, answer) => sum + (answer.marksAwarded || 0), 0),
        maxMarks: evaluation.questions.reduce((sum, question) => sum + question.maxMarks, 0)
      };
      setViewEvaluationModal({ isOpen: true, evaluation: evaluationDetails });
    }
  };

  const handleBackToEvaluationList = () => {
    setIsEvaluating(false);
    setCurrentEvaluation(null);
    setCurrentQuestionIndex(0);
  };

  if (isEvaluating && currentEvaluation) {
    const currentQuestion = currentEvaluation.questions[currentQuestionIndex];
    const currentAnswer = currentEvaluation.answers[currentQuestionIndex];

    return (
      <div className="min-h-screen bg-background">
        {/* Full-screen Evaluation Modal */}
        <div className="fixed inset-0 bg-background z-50 overflow-auto">
          {/* Header */}
          <div className="bg-card border-b border-border p-4">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={handleBackToEvaluationList}
                  className="flex items-center gap-2 px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                >
                  <BackIcon className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <div>
                  <h1 className="text-xl font-bold text-foreground">{currentEvaluation.testTitle}</h1>
                  <p className="text-muted-foreground">
                    Evaluating: {currentEvaluation.studentName} ({currentEvaluation.rollNumber})
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">
                  Question {currentQuestionIndex + 1} of {currentEvaluation.questions.length}
                </p>
                <div className="w-32">
                  <Progress value={((currentQuestionIndex + 1) / currentEvaluation.questions.length) * 100} />
                </div>
              </div>
            </div>
          </div>

          {!isLastQuestion || !currentAnswer.marksAwarded ? (
            /* Question Evaluation View */
            <div className="max-w-6xl mx-auto p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Question Section */}
                <div className="space-y-6">
                  <div className="card">
                    <div className="card-header">
                      <h3 className="font-semibold">Question {currentQuestionIndex + 1}</h3>
                      <span className="text-sm text-muted-foreground">Max Marks: {currentQuestion?.maxMarks}</span>
                    </div>
                    <div className="card-body">
                      <p className="text-foreground leading-relaxed">{currentQuestion?.content}</p>
                    </div>
                  </div>

                  {/* Student Answer */}
                  <div className="card">
                    <div className="card-header">
                      <h3 className="font-semibold">Student's Answer</h3>
                    </div>
                    <div className="card-body">
                      <div className="bg-muted p-4 rounded border">
                        <pre className="whitespace-pre-wrap text-sm text-foreground font-mono">
                          {currentAnswer?.answer}
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Evaluation Section */}
                <div className="space-y-6">
                  <div className="card">
                    <div className="card-header">
                      <h3 className="font-semibold">Award Marks</h3>
                    </div>
                    <div className="card-body space-y-4">
                      <div>
                        <label className="form-label">Marks (out of {currentQuestion?.maxMarks})</label>
                        <input
                          type="number"
                          min="0"
                          max={currentQuestion?.maxMarks}
                          value={currentAnswer?.marksAwarded || ''}
                          onChange={(e) => handleMarksChange(Number(e.target.value))}
                          className="form-control"
                          placeholder="Enter marks"
                        />
                      </div>

                      <div>
                        <label className="form-label">Feedback (Optional)</label>
                        <textarea
                          rows={4}
                          value={currentAnswer?.feedback || ''}
                          onChange={(e) => handleFeedbackChange(e.target.value)}
                          className="form-control resize-none"
                          placeholder="Enter feedback for the student..."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between">
                    <button
                      onClick={prevQuestion}
                      disabled={currentQuestionIndex === 0}
                      className="btn-secondary flex items-center space-x-2 disabled:opacity-50"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>

                    <button
                      onClick={nextQuestion}
                      disabled={isLastQuestion}
                      className="btn-primary flex items-center space-x-2 disabled:opacity-50"
                    >
                      <span>Next</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Summary Page */
            <div className="max-w-4xl mx-auto p-6">
              <div className="card">
                <div className="card-header">
                  <h2 className="text-xl font-bold">Evaluation Summary</h2>
                  <p className="text-muted-foreground">Review marks before final submission</p>
                </div>
                <div className="card-body space-y-6">
                  {/* Summary Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full border border-border rounded">
                      <thead>
                        <tr className="bg-muted">
                          <th className="text-left p-3 border-b">Question</th>
                          <th className="text-center p-3 border-b">Max Marks</th>
                          <th className="text-center p-3 border-b">Marks Awarded</th>
                          <th className="text-left p-3 border-b">Feedback</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentEvaluation.questions.map((question, index) => {
                          const answer = currentEvaluation.answers[index];
                          return (
                            <tr key={question.id} className="border-b">
                              <td className="p-3 text-sm">Question {index + 1}</td>
                              <td className="p-3 text-center">{question.maxMarks}</td>
                              <td className="p-3 text-center font-semibold">
                                {answer?.marksAwarded || 0}
                              </td>
                              <td className="p-3 text-sm text-muted-foreground">
                                {answer?.feedback || 'No feedback provided'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot>
                        <tr className="bg-muted font-semibold">
                          <td className="p-3">Total</td>
                          <td className="p-3 text-center">{maxMarks}</td>
                          <td className="p-3 text-center text-lg">{totalMarks}</td>
                          <td className="p-3"></td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  {/* Faculty Info */}
                  <div className="text-right text-sm text-muted-foreground">
                    <p>Evaluated by: Dr. Faculty Name</p>
                    <p>Date: {new Date().toLocaleDateString()}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-between">
                    <button
                      onClick={() => {
                        // Navigate back to questions view - go to last question or first unevaluated
                        const hasUnevaluatedQuestions = currentEvaluation.answers.some((answer) => 
                          answer.marksAwarded === undefined || answer.marksAwarded === null
                        );
                        if (hasUnevaluatedQuestions) {
                          // Find first unevaluated question
                          const firstUnevaluated = currentEvaluation.answers.findIndex((answer) => 
                            answer.marksAwarded === undefined || answer.marksAwarded === null
                          );
                          setCurrentQuestionIndex(firstUnevaluated >= 0 ? firstUnevaluated : 0);
                        } else {
                          setCurrentQuestionIndex(currentEvaluation.questions.length - 1);
                        }
                      }}
                      className="btn-secondary"
                    >
                      Back to Questions
                    </button>
                    <button
                      onClick={submitEvaluation}
                      className="btn-success flex items-center space-x-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>Submit Evaluation</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* View Evaluation Modal */}
      <ViewEvaluationModal
        evaluation={viewEvaluationModal.evaluation}
        isOpen={viewEvaluationModal.isOpen}
        onClose={() => setViewEvaluationModal({ isOpen: false, evaluation: null })}
      />
      <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Evaluation</h1>
        <p className="text-muted-foreground">Review and evaluate student test submissions</p>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="card-body">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-foreground">Filter by Status:</span>
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 text-sm rounded ${
                filter === 'all' ? 'btn-primary' : 'btn-secondary'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-3 py-1 text-sm rounded ${
                filter === 'pending' ? 'bg-warning text-warning-foreground' : 'btn-secondary'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter('evaluated')}
              className={`px-3 py-1 text-sm rounded ${
                filter === 'evaluated' ? 'btn-success' : 'btn-secondary'
              }`}
            >
              Evaluated
            </button>
          </div>
        </div>
      </div>

      {/* Evaluations Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted">
                <th className="text-left p-4 font-semibold">Student Name</th>
                <th className="text-left p-4 font-semibold">Student ID</th>
                <th className="text-left p-4 font-semibold">Test Name</th>
                <th className="text-left p-4 font-semibold">Status</th>
                <th className="text-left p-4 font-semibold">Progress</th>
                <th className="text-center p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEvaluations.map((evaluation) => (
                <tr key={evaluation.id} className="border-b hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-medium">{evaluation.studentName}</td>
                  <td className="p-4">{evaluation.studentId}</td>
                  <td className="p-4">{evaluation.testTitle}</td>
                  <td className="p-4">
                    {evaluation.status === 'pending' ? (
                      <span className="flex items-center space-x-2 text-warning">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-medium">Pending</span>
                      </span>
                    ) : (
                      <span className="flex items-center space-x-2 text-success">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Evaluated</span>
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="progress w-24">
                        <div 
                          className={`progress-bar ${evaluation.progress >= 70 ? 'progress-bar-success' : 'progress-bar-primary'}`}
                          style={{ width: `${evaluation.progress}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{evaluation.progress}%</span>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    {evaluation.status === 'pending' ? (
                      <button
                        onClick={() => handleEvaluate(evaluation)}
                        className="btn-primary"
                      >
                        Evaluate
                      </button>
                    ) : (
                      <button
                        onClick={() => handleViewEvaluation(evaluation.id)}
                        className="btn-outline text-sm"
                      >
                        View
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </div>
    </>
  );
};

export default Evaluation;
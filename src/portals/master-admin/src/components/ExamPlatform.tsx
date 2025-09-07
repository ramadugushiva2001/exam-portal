import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { 
  Clock, 
  ChevronLeft,
  ChevronRight,
  Save,
  RotateCcw,
  Send,
  CheckCircle,
  AlertCircle,
  Eye
} from "lucide-react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

export default function ExamPlatform() {
  const navigate = useNavigate();
  const { examId } = useParams();
  const [searchParams] = useSearchParams();
  const examType = searchParams.get("type");

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes in seconds
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [markedForReview, setMarkedForReview] = useState(new Set());

  // Mock exam data - in real app, fetch from API
  const examData = {
    title: "Arithmetic Test 1",
    duration: "60 mins",
    totalQuestions: 30,
    questions: Array.from({ length: 30 }, (_, i) => ({
      id: i + 1,
      question: `Question ${i + 1}: What is the result of ${Math.floor(Math.random() * 100)} + ${Math.floor(Math.random() * 100)}?`,
      options: [
        `Option A: ${Math.floor(Math.random() * 200)}`,
        `Option B: ${Math.floor(Math.random() * 200)}`,
        `Option C: ${Math.floor(Math.random() * 200)}`,
        `Option D: ${Math.floor(Math.random() * 200)}`
      ],
      correctAnswer: 0
    }))
  };

  useEffect(() => {
    if (timeLeft > 0 && !isSubmitted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isSubmitted) {
      handleSubmitExam();
    }
  }, [timeLeft, isSubmitted]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (value: string) => {
    setAnswers({
      ...answers,
      [currentQuestion]: value
    });
  };

  const handleClearResponse = () => {
    const newAnswers = { ...answers };
    delete newAnswers[currentQuestion];
    setAnswers(newAnswers);
  };

  const handleMarkForReview = () => {
    const newMarked = new Set(markedForReview);
    if (newMarked.has(currentQuestion)) {
      newMarked.delete(currentQuestion);
    } else {
      newMarked.add(currentQuestion);
    }
    setMarkedForReview(newMarked);
  };

  const handleSaveAndNext = () => {
    if (currentQuestion < examData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleSubmitExam = () => {
    setIsSubmitted(true);
    // In real app, submit to API
  };

  const getQuestionStatus = (index: number) => {
    if (answers[index]) return "answered";
    if (markedForReview.has(index)) return "review";
    return "unanswered";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "answered": return "bg-success text-success-foreground";
      case "review": return "bg-warning text-warning-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const attemptedCount = Object.keys(answers).length;
  const unansweredCount = examData.questions.length - attemptedCount;
  const reviewCount = markedForReview.size;

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-2xl mx-auto pt-20">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-success/10 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
              <CardTitle className="text-2xl">Exam Submitted Successfully</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-2xl font-bold text-primary">{attemptedCount}</div>
                  <p className="text-muted-foreground">Attempted</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-muted-foreground">{unansweredCount}</div>
                  <p className="text-muted-foreground">Unanswered</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-warning">{reviewCount}</div>
                  <p className="text-muted-foreground">For Review</p>
                </div>
              </div>
              
              <p className="text-muted-foreground">
                Your responses have been recorded. Results will be available shortly.
              </p>

              <div className="flex space-x-4 justify-center">
                <Button onClick={() => navigate("/results")}>
                  <Eye className="mr-2 h-4 w-4" />
                  View Report
                </Button>
                <Button variant="outline" onClick={() => navigate("/exams")}>
                  Back to Exams
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold">{examData.title}</h1>
              <p className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {examData.questions.length}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className={`font-mono text-sm ${timeLeft < 300 ? 'text-destructive' : 'text-foreground'}`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
              <Button onClick={handleSubmitExam} variant="destructive" size="sm">
                <Send className="mr-2 h-4 w-4" />
                Submit
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Question Panel */}
          <div className="lg:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg">
                    Question {currentQuestion + 1}
                  </CardTitle>
                  <Badge variant={markedForReview.has(currentQuestion) ? "default" : "outline"}>
                    {markedForReview.has(currentQuestion) ? "Marked for Review" : "Mark for Review"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-base leading-relaxed">
                  {examData.questions[currentQuestion].question}
                </div>

                <RadioGroup
                  value={answers[currentQuestion] || ""}
                  onValueChange={handleAnswerChange}
                  className="space-y-3"
                >
                  {examData.questions[currentQuestion].options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50">
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                      <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                <div className="flex justify-between items-center pt-4 border-t">
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      onClick={handleClearResponse}
                      disabled={!answers[currentQuestion]}
                    >
                      <RotateCcw className="mr-2 h-4 w-4" />
                      Clear Response
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleMarkForReview}
                    >
                      <AlertCircle className="mr-2 h-4 w-4" />
                      {markedForReview.has(currentQuestion) ? "Unmark" : "Mark for Review"}
                    </Button>
                  </div>

                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                      disabled={currentQuestion === 0}
                    >
                      <ChevronLeft className="mr-2 h-4 w-4" />
                      Previous
                    </Button>
                    <Button onClick={handleSaveAndNext}>
                      <Save className="mr-2 h-4 w-4" />
                      Save & Next
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Completed</span>
                    <span>{Math.round((attemptedCount / examData.questions.length) * 100)}%</span>
                  </div>
                  <Progress value={(attemptedCount / examData.questions.length) * 100} className="h-2" />
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="text-center p-2 rounded bg-success/10">
                    <div className="font-semibold text-success">{attemptedCount}</div>
                    <div className="text-muted-foreground">Attempted</div>
                  </div>
                  <div className="text-center p-2 rounded bg-muted/50">
                    <div className="font-semibold">{unansweredCount}</div>
                    <div className="text-muted-foreground">Unanswered</div>
                  </div>
                  <div className="text-center p-2 rounded bg-warning/10">
                    <div className="font-semibold text-warning">{reviewCount}</div>
                    <div className="text-muted-foreground">Review</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Question Navigator */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2">
                  {examData.questions.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentQuestion(index)}
                      className={`
                        h-8 w-8 rounded text-xs font-medium transition-colors
                        ${currentQuestion === index 
                          ? 'ring-2 ring-primary ring-offset-2' 
                          : ''
                        }
                        ${getStatusColor(getQuestionStatus(index))}
                      `}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { 
  Clock, 
  ChevronRight,
  CheckCircle,
  XCircle,
  Eye,
  ArrowLeft,
  Trophy,
  Target
} from "lucide-react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

export default function PracticeExamPlatform() {
  const navigate = useNavigate();
  const { testId } = useParams();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [timeSpent, setTimeSpent] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [startTime] = useState(Date.now());

  // Mock practice test data based on category
  const getPracticeTestData = () => {
    const baseData = {
      arithmetic: {
        title: `Arithmetic Test ${testId}`,
        questions: [
          {
            id: 1,
            question: "What is 15% of 240?",
            options: ["36", "32", "40", "38"],
            correctAnswer: 0,
            explanation: "To find 15% of 240: (15/100) × 240 = 0.15 × 240 = 36"
          },
          {
            id: 2,
            question: "If a train travels 120 km in 2 hours, what is its speed?",
            options: ["50 km/h", "60 km/h", "70 km/h", "80 km/h"],
            correctAnswer: 1,
            explanation: "Speed = Distance ÷ Time = 120 km ÷ 2 hours = 60 km/h"
          },
          {
            id: 3,
            question: "What is the compound interest on Rs. 1000 for 2 years at 10% per annum?",
            options: ["Rs. 210", "Rs. 200", "Rs. 220", "Rs. 230"],
            correctAnswer: 0,
            explanation: "CI = P(1 + r/100)^t - P = 1000(1.1)^2 - 1000 = 1210 - 1000 = Rs. 210"
          }
        ]
      },
      reasoning: {
        title: `Reasoning Test ${testId}`,
        questions: [
          {
            id: 1,
            question: "Complete the series: 2, 6, 12, 20, ?",
            options: ["30", "32", "28", "34"],
            correctAnswer: 0,
            explanation: "Pattern: n×(n+1) where n=1,2,3,4,5... So next is 5×6 = 30"
          },
          {
            id: 2,
            question: "If BOOK is coded as DPPM, how is DESK coded?",
            options: ["FGUM", "FGUK", "FGTM", "FGSK"],
            correctAnswer: 1,
            explanation: "Each letter is shifted by +2 positions: D→F, E→G, S→U, K→K becomes FGUK"
          },
          {
            id: 3,
            question: "Which number comes next in the sequence: 1, 4, 9, 16, ?",
            options: ["20", "25", "24", "30"],
            correctAnswer: 1,
            explanation: "These are perfect squares: 1², 2², 3², 4², so next is 5² = 25"
          }
        ]
      },
      verbal: {
        title: `Verbal Test ${testId}`,
        questions: [
          {
            id: 1,
            question: "Choose the synonym of 'Abundant':",
            options: ["Scarce", "Plentiful", "Rare", "Limited"],
            correctAnswer: 1,
            explanation: "Abundant means existing in large quantities; plentiful is the closest synonym."
          },
          {
            id: 2,
            question: "Identify the correct sentence:",
            options: [
              "Neither he nor she are coming",
              "Neither he nor she is coming", 
              "Neither he or she are coming",
              "Neither he or she is coming"
            ],
            correctAnswer: 1,
            explanation: "With 'neither...nor', the verb agrees with the subject closer to it. 'She is' is correct."
          },
          {
            id: 3,
            question: "What does 'Procrastinate' mean?",
            options: ["To delay", "To hurry", "To forget", "To remember"],
            correctAnswer: 0,
            explanation: "Procrastinate means to delay or postpone action; to put off doing something."
          }
        ]
      },
      technical: {
        title: `Technical Test ${testId}`,
        questions: [
          {
            id: 1,
            question: "What is the time complexity of binary search?",
            options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
            correctAnswer: 1,
            explanation: "Binary search divides the search space in half with each iteration, resulting in O(log n) time complexity."
          },
          {
            id: 2,
            question: "Which data structure uses LIFO principle?",
            options: ["Queue", "Stack", "Array", "Linked List"],
            correctAnswer: 1,
            explanation: "Stack follows Last In First Out (LIFO) principle - the last element added is the first to be removed."
          },
          {
            id: 3,
            question: "What does CSS stand for?",
            options: [
              "Computer Style Sheets",
              "Cascading Style Sheets", 
              "Creative Style Sheets",
              "Colorful Style Sheets"
            ],
            correctAnswer: 1,
            explanation: "CSS stands for Cascading Style Sheets, used for styling HTML elements."
          }
        ]
      }
    };
    return baseData[category] || baseData.arithmetic;
  };

  const testData = getPracticeTestData();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpent(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [startTime]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (value: string) => {
    if (!showFeedback) {
      setSelectedAnswer(value);
    }
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;
    
    const correctAnswer = testData.questions[currentQuestion].correctAnswer;
    const isAnswerCorrect = parseInt(selectedAnswer) === correctAnswer;
    
    setIsCorrect(isAnswerCorrect);
    setShowFeedback(true);
    
    if (isAnswerCorrect) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < testData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer("");
      setShowFeedback(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleFinishTest = () => {
    navigate(`/results?testId=${testId}&category=${category}&score=${score}&total=${testData.questions.length}&timeSpent=${timeSpent}&type=practice`);
  };

  if (isCompleted) {
    const percentage = Math.round((score / testData.questions.length) * 100);
    
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-2xl mx-auto pt-20">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-success/10 flex items-center justify-center">
                <Trophy className="h-8 w-8 text-success" />
              </div>
              <CardTitle className="text-2xl">Practice Test Completed!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <div className="text-4xl font-bold text-primary">{percentage}%</div>
                <p className="text-muted-foreground">
                  You scored {score} out of {testData.questions.length} questions correctly
                </p>
                <p className="text-sm text-muted-foreground">
                  Time taken: {formatTime(timeSpent)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-4 rounded-lg bg-success/10">
                  <div className="text-2xl font-bold text-success">{score}</div>
                  <p className="text-sm text-muted-foreground">Correct</p>
                </div>
                <div className="p-4 rounded-lg bg-destructive/10">
                  <div className="text-2xl font-bold text-destructive">{testData.questions.length - score}</div>
                  <p className="text-sm text-muted-foreground">Incorrect</p>
                </div>
              </div>

              <div className="flex space-x-4 justify-center">
                <Button onClick={handleFinishTest}>
                  <Eye className="mr-2 h-4 w-4" />
                  View Detailed Results
                </Button>
                <Button variant="outline" onClick={() => navigate("/practice")}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Practice
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const currentQ = testData.questions[currentQuestion];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold">{testData.title}</h1>
              <p className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {testData.questions.length}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="font-mono text-sm text-foreground">
                  {formatTime(timeSpent)}
                </span>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigate("/practice")}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Exit
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-3xl mx-auto">
          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Progress</span>
              <span>{Math.round(((currentQuestion + (showFeedback ? 1 : 0)) / testData.questions.length) * 100)}%</span>
            </div>
            <Progress 
              value={((currentQuestion + (showFeedback ? 1 : 0)) / testData.questions.length) * 100} 
              className="h-2" 
            />
          </div>

          {/* Question Card */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">
                  Question {currentQuestion + 1}
                </CardTitle>
                <Badge variant="outline">
                  <Target className="mr-1 h-3 w-3" />
                  {category?.charAt(0).toUpperCase() + category?.slice(1)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-base leading-relaxed">
                {currentQ.question}
              </div>

              <RadioGroup
                value={selectedAnswer}
                onValueChange={handleAnswerSelect}
                className="space-y-3"
                disabled={showFeedback}
              >
                {currentQ.options.map((option, index) => (
                  <div 
                    key={index} 
                    className={`
                      flex items-center space-x-2 p-3 rounded-lg border transition-colors
                      ${showFeedback 
                        ? index === currentQ.correctAnswer 
                          ? 'bg-success/10 border-success' 
                          : parseInt(selectedAnswer) === index 
                            ? 'bg-destructive/10 border-destructive' 
                            : 'bg-muted/50'
                        : 'hover:bg-muted/50'
                      }
                    `}
                  >
                    <RadioGroupItem 
                      value={index.toString()} 
                      id={`option-${index}`}
                      disabled={showFeedback}
                    />
                    <Label 
                      htmlFor={`option-${index}`} 
                      className="flex-1 cursor-pointer flex items-center"
                    >
                      {option}
                      {showFeedback && index === currentQ.correctAnswer && (
                        <CheckCircle className="ml-2 h-4 w-4 text-success" />
                      )}
                      {showFeedback && parseInt(selectedAnswer) === index && index !== currentQ.correctAnswer && (
                        <XCircle className="ml-2 h-4 w-4 text-destructive" />
                      )}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              {/* Feedback Section */}
              {showFeedback && (
                <div className={`p-4 rounded-lg ${isCorrect ? 'bg-success/10' : 'bg-destructive/10'}`}>
                  <div className="flex items-center space-x-2 mb-2">
                    {isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-success" />
                    ) : (
                      <XCircle className="h-5 w-5 text-destructive" />
                    )}
                    <span className={`font-medium ${isCorrect ? 'text-success' : 'text-destructive'}`}>
                      {isCorrect ? 'Correct!' : 'Incorrect'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {currentQ.explanation}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-end pt-4 border-t">
                {!showFeedback ? (
                  <Button 
                    onClick={handleSubmitAnswer}
                    disabled={!selectedAnswer}
                  >
                    Submit Answer
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button onClick={handleNextQuestion}>
                    {currentQuestion < testData.questions.length - 1 ? 'Next Question' : 'Finish Test'}
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Score Display */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center space-x-4 text-sm text-muted-foreground">
              <span>Current Score: <span className="font-medium text-foreground">{score}/{currentQuestion + (showFeedback ? 1 : 0)}</span></span>
              <span>•</span>
              <span>Time: <span className="font-medium text-foreground">{formatTime(timeSpent)}</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
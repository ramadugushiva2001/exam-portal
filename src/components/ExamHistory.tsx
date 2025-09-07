import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { 
  ChevronDown,
  CheckCircle,
  XCircle,
  Clock,
  ArrowLeft,
  Target,
  BarChart3
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

export default function ExamHistory() {
  const navigate = useNavigate();
  const { examId } = useParams();
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  // Mock exam history data
  const examHistory = {
    examName: "Google Company Assessment",
    completedAt: "2024-01-15 10:30 AM",
    duration: "180 mins",
    totalQuestions: 100,
    score: 85,
    sections: [
      {
        name: "Arithmetic",
        questions: 25,
        score: 22,
        percentage: 88
      },
      {
        name: "Reasoning",
        questions: 25,
        score: 21,
        percentage: 84
      },
      {
        name: "Verbal",
        questions: 25,
        score: 20,
        percentage: 80
      },
      {
        name: "Technical",
        questions: 25,
        score: 22,
        percentage: 88
      }
    ],
    questions: Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      section: ["Arithmetic", "Reasoning", "Verbal", "Technical"][Math.floor(i / 25)],
      question: `Question ${i + 1}: This is a sample question text that would appear in the actual exam.`,
      options: [
        "Option A: First possible answer",
        "Option B: Second possible answer", 
        "Option C: Third possible answer",
        "Option D: Fourth possible answer"
      ],
      userAnswer: Math.floor(Math.random() * 4),
      correctAnswer: Math.floor(Math.random() * 4),
      explanation: "This is the explanation for why this answer is correct. It provides detailed reasoning and helps understand the concept."
    }))
  };

  const getSectionColor = (percentage: number) => {
    if (percentage >= 90) return "text-success";
    if (percentage >= 80) return "text-info";
    if (percentage >= 70) return "text-warning";
    return "text-destructive";
  };

  const isAnswerCorrect = (question: any) => {
    return question.userAnswer === question.correctAnswer;
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="icon" onClick={() => navigate("/exams")}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Exam History</h1>
              <p className="text-muted-foreground">{examHistory.examName}</p>
            </div>
          </div>
          <Badge variant="outline" className="text-sm">
            Completed: {examHistory.completedAt}
          </Badge>
        </div>

        {/* Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Performance</CardTitle>
            <CardDescription>Your complete exam results and analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{examHistory.score}%</div>
                <p className="text-sm text-muted-foreground">Overall Score</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">{examHistory.totalQuestions}</div>
                <p className="text-sm text-muted-foreground">Total Questions</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-info">{examHistory.duration}</div>
                <p className="text-sm text-muted-foreground">Duration</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-success">
                  {examHistory.questions.filter(q => isAnswerCorrect(q)).length}
                </div>
                <p className="text-sm text-muted-foreground">Correct Answers</p>
              </div>
            </div>

            {/* Section-wise Performance */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Section-wise Performance</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {examHistory.sections.map((section, index) => (
                  <Card key={index}>
                    <CardContent className="pt-4">
                      <div className="text-center space-y-2">
                        <h4 className="font-medium">{section.name}</h4>
                        <div className={`text-2xl font-bold ${getSectionColor(section.percentage)}`}>
                          {section.percentage}%
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {section.score}/{section.questions} correct
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Questions with Answers */}
        <Card>
          <CardHeader>
            <CardTitle>Question-wise Analysis</CardTitle>
            <CardDescription>Review all questions with your answers and explanations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {examHistory.questions.map((question, index) => (
              <Collapsible key={question.id}>
                <CollapsibleTrigger
                  className="w-full"
                  onClick={() => setExpandedQuestion(expandedQuestion === index ? null : index)}
                >
                  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {isAnswerCorrect(question) ? (
                          <CheckCircle className="h-5 w-5 text-success" />
                        ) : (
                          <XCircle className="h-5 w-5 text-destructive" />
                        )}
                        <span className="font-medium">Question {question.id}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {question.section}
                      </Badge>
                    </div>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedQuestion === index ? 'rotate-180' : ''}`} />
                  </div>
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <div className="p-6 bg-muted/20 border border-t-0 rounded-b-lg space-y-6">
                    {/* Question Text */}
                    <div>
                      <h4 className="font-medium mb-2">Question:</h4>
                      <p className="text-muted-foreground">{question.question}</p>
                    </div>

                    {/* Options */}
                    <div>
                      <h4 className="font-medium mb-3">Options:</h4>
                      <div className="space-y-2">
                        {question.options.map((option, optionIndex) => (
                          <div
                            key={optionIndex}
                            className={`p-3 rounded-lg border ${
                              optionIndex === question.correctAnswer
                                ? 'bg-success/10 border-success text-success-foreground'
                                : optionIndex === question.userAnswer && optionIndex !== question.correctAnswer
                                ? 'bg-destructive/10 border-destructive text-destructive-foreground'
                                : 'bg-background'
                            }`}
                          >
                            <div className="flex items-center space-x-2">
                              <span className="font-medium">
                                {String.fromCharCode(65 + optionIndex)}.
                              </span>
                              <span>{option}</span>
                              {optionIndex === question.userAnswer && (
                                <Badge variant="outline" className="ml-auto text-xs">
                                  Your Answer
                                </Badge>
                              )}
                              {optionIndex === question.correctAnswer && (
                                <Badge className="ml-auto text-xs bg-success">
                                  Correct
                                </Badge>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Explanation */}
                    <div>
                      <h4 className="font-medium mb-2">Explanation:</h4>
                      <p className="text-muted-foreground bg-background p-3 rounded-lg border">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            ))}
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-center space-x-4">
          <Button onClick={() => navigate("/results")}>
            <BarChart3 className="mr-2 h-4 w-4" />
            View Full Report
          </Button>
          <Button variant="outline" onClick={() => navigate("/exams")}>
            Back to Exams
          </Button>
        </div>
      </div>
    </div>
  );
}
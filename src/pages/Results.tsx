import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { 
  Download, 
  Eye, 
  TrendingUp, 
  Trophy,
  Calendar,
  BarChart3,
  FileText,
  Target,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  Play
} from "lucide-react";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function Results() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const examId = searchParams.get("examId");
  const [selectedExamDetails, setSelectedExamDetails] = useState(null);

  // Check if this is a practice test result from URL params
  const practiceTestId = searchParams.get("testId");
  const practiceCategory = searchParams.get("category");
  const practiceScore = searchParams.get("score");
  const practiceTotal = searchParams.get("total");
  const practiceTimeSpent = searchParams.get("timeSpent");
  const practiceType = searchParams.get("type");

  const isPracticeResult = practiceType === "practice" && practiceTestId;

  const examResults = [
    {
      id: 1,
      examName: "Google Company Assessment",
      score: 92,
      maxScore: 100,
      rank: 5,
      totalStudents: 45,
      date: "2024-01-15",
      type: "Company",
      feedback: "Excellent performance across all sections",
      swotAvailable: true,
      pdfAvailable: true,
      sections: [
        { name: "Arithmetic", score: 23, total: 25, percentage: 92 },
        { name: "Reasoning", score: 22, total: 25, percentage: 88 },
        { name: "Verbal", score: 24, total: 25, percentage: 96 },
        { name: "Technical", score: 23, total: 25, percentage: 92 }
      ],
      swotAnalysis: {
        strengths: ["Strong logical reasoning", "Excellent verbal comprehension", "Good mathematical skills"],
        weaknesses: ["Time management in technical section", "Pattern recognition needs improvement"],
        opportunities: ["Advanced algorithm practice", "System design concepts", "Communication skills"],
        threats: ["Competition level increasing", "Technology trends changing rapidly"]
      }
    },
    {
      id: 2,
      examName: "React Fundamentals Mock Test",
      score: 88,
      maxScore: 100,
      rank: 8,
      totalStudents: 52,
      date: "2024-01-12",
      type: "Technical",
      feedback: "Good understanding of React concepts",
      swotAvailable: true,
      pdfAvailable: true,
      sections: [
        { name: "Components", score: 18, total: 20, percentage: 90 },
        { name: "Hooks", score: 16, total: 20, percentage: 80 },
        { name: "State Management", score: 17, total: 20, percentage: 85 },
        { name: "Testing", score: 19, total: 20, percentage: 95 }
      ],
      swotAnalysis: {
        strengths: ["Excellent testing knowledge", "Good component architecture"],
        weaknesses: ["Hook optimization", "Performance considerations"],
        opportunities: ["Advanced patterns", "Server-side rendering"],
        threats: ["Framework evolution", "Competition with other libraries"]
      }
    },
    {
      id: 3,
      examName: "Arithmetic Test 3",
      score: 76,
      maxScore: 100,
      rank: 15,
      totalStudents: 38,
      date: "2024-01-08",
      type: "Mock",
      feedback: "Need improvement in complex calculations",
      swotAvailable: true,
      pdfAvailable: true,
      sections: [
        { name: "Basic Arithmetic", score: 18, total: 20, percentage: 90 },
        { name: "Percentages", score: 14, total: 20, percentage: 70 },
        { name: "Ratios", score: 15, total: 20, percentage: 75 },
        { name: "Word Problems", score: 13, total: 20, percentage: 65 }
      ],
      swotAnalysis: {
        strengths: ["Strong basic arithmetic", "Good number sense"],
        weaknesses: ["Complex word problems", "Time management"],
        opportunities: ["Practice more word problems", "Speed calculation techniques"],
        threats: ["Increasing difficulty levels", "Time pressure"]
      }
    }
  ];

  const practiceResults = [
    {
      id: 1,
      testName: "SQL Queries Practice",
      score: 94,
      timeSpent: "35 mins",
      date: "2024-01-20",
      category: "Database",
      type: "practice"
    },
    {
      id: 2,
      testName: "LSRW Speaking Test",
      score: 87,
      timeSpent: "25 mins",
      date: "2024-01-19",
      category: "LSRW",
      type: "lsrw"
    },
    {
      id: 3,
      testName: "Algorithm Complexity",
      score: 91,
      timeSpent: "40 mins",
      date: "2024-01-18",
      category: "Algorithms",
      type: "practice"
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-success";
    if (score >= 80) return "text-info";
    if (score >= 70) return "text-warning";
    return "text-destructive";
  };

  const getScoreBadgeVariant = (score: number) => {
    if (score >= 90) return "default";
    if (score >= 80) return "secondary";
    if (score >= 70) return "outline";
    return "destructive";
  };

  const getSectionColor = (percentage: number) => {
    if (percentage >= 90) return "text-success";
    if (percentage >= 80) return "text-info";
    if (percentage >= 70) return "text-warning";
    return "text-destructive";
  };

  const SWOTAnalysisDialog = ({ exam }) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Eye className="mr-2 h-4 w-4" />
          View SWOT
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>SWOT Analysis - {exam.examName}</DialogTitle>
          <DialogDescription>
            Detailed analysis of your performance and recommendations
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Overall Score */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Performance Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className={`text-3xl font-bold ${getScoreColor(exam.score)}`}>
                    {exam.score}%
                  </div>
                  <p className="text-sm text-muted-foreground">Overall Score</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">#{exam.rank}</div>
                  <p className="text-sm text-muted-foreground">Rank</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-foreground">{exam.totalStudents}</div>
                  <p className="text-sm text-muted-foreground">Students</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-info">
                    {Math.round((exam.rank / exam.totalStudents) * 100)}%
                  </div>
                  <p className="text-sm text-muted-foreground">Percentile</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section-wise Performance */}
          {exam.sections && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Section-wise Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {exam.sections.map((section, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{section.name}</span>
                        <div className="flex items-center space-x-2">
                          <span className={`font-bold ${getSectionColor(section.percentage)}`}>
                            {section.percentage}%
                          </span>
                          <span className="text-sm text-muted-foreground">
                            ({section.score}/{section.total})
                          </span>
                        </div>
                      </div>
                      <Progress value={section.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* SWOT Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center text-success">
                  <CheckCircle className="mr-2 h-5 w-5" />
                  Strengths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {exam.swotAnalysis.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <ArrowUp className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{strength}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center text-destructive">
                  <XCircle className="mr-2 h-5 w-5" />
                  Weaknesses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {exam.swotAnalysis.weaknesses.map((weakness, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <ArrowDown className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{weakness}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center text-info">
                  <Target className="mr-2 h-5 w-5" />
                  Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {exam.swotAnalysis.opportunities.map((opportunity, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <Target className="h-4 w-4 text-info mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{opportunity}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center text-warning">
                  <AlertTriangle className="mr-2 h-5 w-5" />
                  Threats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {exam.swotAnalysis.threats.map((threat, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <AlertTriangle className="h-4 w-4 text-warning mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{threat}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  const ExamDetailsDialog = ({ exam }) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <FileText className="mr-2 h-4 w-4" />
          View Details
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Exam Details - {exam.examName}</DialogTitle>
          <DialogDescription>
            Complete information about this exam
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <label className="font-medium">Exam Type:</label>
              <p className="text-muted-foreground">{exam.type}</p>
            </div>
            <div>
              <label className="font-medium">Date Taken:</label>
              <p className="text-muted-foreground">{exam.date}</p>
            </div>
            <div>
              <label className="font-medium">Score:</label>
              <p className={getScoreColor(exam.score)}>{exam.score}%</p>
            </div>
            <div>
              <label className="font-medium">Rank:</label>
              <p className="text-foreground">#{exam.rank} out of {exam.totalStudents}</p>
            </div>
          </div>
          
          <div>
            <label className="font-medium">Feedback:</label>
            <p className="text-muted-foreground mt-1">{exam.feedback}</p>
          </div>

          {exam.sections && (
            <div>
              <label className="font-medium">Section Performance:</label>
              <div className="mt-2 space-y-2">
                {exam.sections.map((section, index) => (
                  <div key={index} className="flex justify-between items-center p-2 bg-muted rounded">
                    <span>{section.name}</span>
                    <span className={getSectionColor(section.percentage)}>
                      {section.score}/{section.total} ({section.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );

  if (isPracticeResult) {
    const percentage = Math.round((parseInt(practiceScore) / parseInt(practiceTotal)) * 100);
    const formatTime = (seconds: number) => {
      const minutes = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${minutes}:${secs.toString().padStart(2, '0')}`;
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Practice Test Results</h1>
            <p className="text-muted-foreground">{practiceCategory?.charAt(0).toUpperCase() + practiceCategory?.slice(1)} Test {practiceTestId}</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/practice")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Practice
          </Button>
        </div>

        {/* Practice Test Score Card */}
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Test Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="text-6xl font-bold text-primary">{percentage}%</div>
              <p className="text-xl text-muted-foreground">
                {practiceScore} out of {practiceTotal} questions correct
              </p>
              <div className="flex justify-center space-x-8 text-sm text-muted-foreground">
                <div>Time: {formatTime(parseInt(practiceTimeSpent))}</div>
                <div>Category: {practiceCategory?.charAt(0).toUpperCase() + practiceCategory?.slice(1)}</div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 rounded-lg bg-success/10">
                <div className="text-2xl font-bold text-success">{practiceScore}</div>
                <p className="text-sm text-muted-foreground">Correct Answers</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-destructive/10">
                <div className="text-2xl font-bold text-destructive">{parseInt(practiceTotal) - parseInt(practiceScore)}</div>
                <p className="text-sm text-muted-foreground">Incorrect Answers</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-info/10">
                <div className="text-2xl font-bold text-info">{formatTime(parseInt(practiceTimeSpent))}</div>
                <p className="text-sm text-muted-foreground">Time Taken</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Analysis</CardTitle>
            <CardDescription>Areas for improvement and strengths</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-foreground mb-2">Overall Performance</h4>
                <div className="flex items-center space-x-4">
                  <Progress value={percentage} className="flex-1" />
                  <span className="text-sm font-medium">{percentage}%</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-success mb-2">Strengths</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {percentage >= 80 && <li>• Excellent {practiceCategory} skills</li>}
                    {percentage >= 60 && <li>• Good problem-solving approach</li>}
                    <li>• Completed test efficiently</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-warning mb-2">Areas for Improvement</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {percentage < 80 && <li>• Review {practiceCategory} concepts</li>}
                    {percentage < 60 && <li>• Practice more questions</li>}
                    <li>• Focus on time management</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle>Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button className="w-full" onClick={() => navigate("/practice")}>
                <Play className="mr-2 h-4 w-4" />
                Take Another Test
              </Button>
              <Button variant="outline" className="w-full" onClick={() => navigate("/exams")}>
                <Target className="mr-2 h-4 w-4" />
                Try Mock Exams
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Results</h1>
          <p className="text-muted-foreground">View your exam results and track your progress</p>
        </div>
        <Button>
          <BarChart3 className="mr-2 h-4 w-4" />
          Analytics Dashboard
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Exams</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">3 completed this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">85.3%</div>
            <p className="text-xs text-muted-foreground">+2.1% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Best Rank</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">#5</div>
            <p className="text-xs text-muted-foreground">Out of 45 students</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Improvement</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">+12%</div>
            <p className="text-xs text-muted-foreground">Since first exam</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="exams" className="space-y-6">
        <TabsList>
          <TabsTrigger value="exams">Exam Results</TabsTrigger>
          <TabsTrigger value="practice">Practice Results</TabsTrigger>
        </TabsList>

        <TabsContent value="exams" className="space-y-4">
          {examResults.map((result) => (
            <Card key={result.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{result.examName}</CardTitle>
                    <CardDescription className="mt-1">{result.feedback}</CardDescription>
                  </div>
                  <Badge variant={getScoreBadgeVariant(result.score)}>
                    {result.type}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${getScoreColor(result.score)}`}>
                      {result.score}%
                    </div>
                    <p className="text-sm text-muted-foreground">Score</p>
                  </div>

                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">#{result.rank}</div>
                    <p className="text-sm text-muted-foreground">Rank</p>
                  </div>

                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">{result.totalStudents}</div>
                    <p className="text-sm text-muted-foreground">Students</p>
                  </div>

                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">{result.date}</div>
                    <p className="text-sm text-muted-foreground">Date</p>
                  </div>

                  <div className="flex flex-col space-y-2">
                    {result.swotAvailable && <SWOTAnalysisDialog exam={result} />}
                    <ExamDetailsDialog exam={result} />
                    {result.pdfAvailable && (
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="practice" className="space-y-4">
          {practiceResults.map((result) => (
            <Card key={result.id}>
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                    <div>
                      <h4 className="font-medium text-foreground">{result.testName}</h4>
                      <p className="text-sm text-muted-foreground">{result.category}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 text-sm">
                    <div className="text-center">
                      <p className={`font-medium ${getScoreColor(result.score)}`}>{result.score}%</p>
                      <p className="text-muted-foreground">Score</p>
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-foreground">{result.timeSpent}</p>
                      <p className="text-muted-foreground">Time</p>
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-foreground">{result.date}</p>
                      <p className="text-muted-foreground">Date</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Eye className="mr-2 h-4 w-4" />
                      Review
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
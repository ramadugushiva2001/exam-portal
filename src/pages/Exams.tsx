import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Clock, 
  Users, 
  Play, 
  CheckCircle,
  BookOpen,
  Target,
  Calculator,
  Brain,
  MessageSquare,
  Code,
  Building,
  History,
  Eye
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Exams() {
  const navigate = useNavigate();
  
  const mockExamCategories = [
    {
      id: 1,
      name: "Arithmetic Tests",
      icon: Calculator,
      color: "text-primary",
      description: "Number problems, calculations, and mathematical reasoning",
      tests: [
        { id: 1, name: "Arithmetic Test 1", duration: "60 mins", questions: 30, difficulty: "Easy", status: "available" },
        { id: 2, name: "Arithmetic Test 2", duration: "60 mins", questions: 30, difficulty: "Medium", status: "available" },
        { id: 3, name: "Arithmetic Test 3", duration: "75 mins", questions: 40, difficulty: "Hard", status: "completed" }
      ]
    },
    {
      id: 2,
      name: "Reasoning Tests",
      icon: Brain,
      color: "text-info",
      description: "Logical reasoning, patterns, and analytical thinking",
      tests: [
        { id: 4, name: "Reasoning Test 1", duration: "45 mins", questions: 25, difficulty: "Easy", status: "available" },
        { id: 5, name: "Reasoning Test 2", duration: "60 mins", questions: 30, difficulty: "Medium", status: "available" },
        { id: 6, name: "Reasoning Test 3", duration: "75 mins", questions: 35, difficulty: "Hard", status: "available" }
      ]
    },
    {
      id: 3,
      name: "Verbal Tests",
      icon: MessageSquare,
      color: "text-success",
      description: "Reading comprehension, vocabulary, and language skills",
      tests: [
        { id: 7, name: "Verbal Test 1", duration: "50 mins", questions: 25, difficulty: "Easy", status: "available" },
        { id: 8, name: "Verbal Test 2", duration: "60 mins", questions: 30, difficulty: "Medium", status: "completed" },
        { id: 9, name: "Verbal Test 3", duration: "70 mins", questions: 35, difficulty: "Hard", status: "available" }
      ]
    },
    {
      id: 4,
      name: "Technical Interview Tests",
      icon: Code,
      color: "text-warning",
      description: "Programming, system design, and technical problem solving",
      tests: [
        { id: 10, name: "Technical Test 1", duration: "90 mins", questions: 20, difficulty: "Medium", status: "available" },
        { id: 11, name: "Technical Test 2", duration: "120 mins", questions: 25, difficulty: "Hard", status: "available" },
        { id: 12, name: "Technical Test 3", duration: "120 mins", questions: 30, difficulty: "Hard", status: "available" }
      ]
    }
  ];

  const assessments = [
    {
      id: 1,
      title: "Frontend Developer Assessment",
      description: "Comprehensive evaluation covering React, JavaScript, and CSS",
      sections: ["JavaScript", "React", "CSS", "Problem Solving"],
      duration: "120 mins",
      totalQuestions: 60,
      assignedBy: "Admin",
      deadline: "2024-02-20",
      status: "available",
      difficulty: "Medium"
    },
    {
      id: 2,
      title: "Backend Developer Assessment",
      description: "Server-side development skills assessment",
      sections: ["Node.js", "Databases", "APIs", "System Design"],
      duration: "150 mins",
      totalQuestions: 75,
      assignedBy: "Admin",
      deadline: "2024-02-25",
      status: "available",
      difficulty: "Hard"
    },
    {
      id: 3,
      title: "Full Stack Assessment",
      description: "Complete web development evaluation",
      sections: ["Frontend", "Backend", "Database", "DevOps"],
      duration: "180 mins",
      totalQuestions: 90,
      assignedBy: "Admin",
      deadline: "2024-02-15",
      status: "completed",
      difficulty: "Hard"
    }
  ];

  const companyExams = [
    {
      id: 1,
      companyName: "Google",
      logo: "G",
      sections: ["Arithmetic", "Reasoning", "Verbal", "Technical"],
      duration: "180 mins",
      totalQuestions: 100,
      deadline: "2024-02-15",
      status: "available",
      description: "Comprehensive assessment covering all skill areas"
    },
    {
      id: 2,
      companyName: "Microsoft",
      logo: "M",
      sections: ["Arithmetic", "Reasoning", "Verbal", "Technical"],
      duration: "150 mins",
      totalQuestions: 80,
      deadline: "2024-02-20",
      status: "completed",
      description: "Multi-section evaluation for software engineering roles"
    },
    {
      id: 3,
      companyName: "Amazon",
      logo: "A",
      sections: ["Arithmetic", "Reasoning", "Verbal", "Technical"],
      duration: "200 mins",
      totalQuestions: 120,
      deadline: "2024-02-25",
      status: "available",
      description: "Leadership principles and technical assessment"
    }
  ];

  const [selectedCategory, setSelectedCategory] = useState(null);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "text-success";
      case "Medium": return "text-warning";
      case "Hard": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "bg-primary text-primary-foreground";
      case "completed": return "bg-success text-success-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const handleStartExam = (examId: number, type: string) => {
    navigate(`/exam-platform/${examId}?type=${type}`);
  };

  const handleViewResults = (examId: number) => {
    navigate(`/results?examId=${examId}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Exams</h1>
          <p className="text-muted-foreground">Take your assigned exams and track your progress</p>
        </div>
      </div>

      <Tabs defaultValue="mock" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="mock">Mock Exams</TabsTrigger>
          <TabsTrigger value="assessments">Assessments</TabsTrigger>
          <TabsTrigger value="company">Company Specific</TabsTrigger>
        </TabsList>

        <TabsContent value="mock" className="space-y-6">
          {!selectedCategory ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mockExamCategories.map((category) => (
                <Card key={category.id} className="hover:shadow-md transition-shadow cursor-pointer group">
                  <CardHeader className="text-center">
                    <div className="mx-auto p-3 rounded-lg bg-muted group-hover:bg-primary/10 transition-colors">
                      <category.icon className={`h-8 w-8 ${category.color}`} />
                    </div>
                    <CardTitle className="text-lg">{category.name}</CardTitle>
                    <CardDescription className="text-center">{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="space-y-3">
                      <div className="text-sm text-muted-foreground">
                        {category.tests.length} tests available
                      </div>
                      <Button 
                        className="w-full" 
                        onClick={() => setSelectedCategory(category)}
                      >
                        <Target className="mr-2 h-4 w-4" />
                        View Tests
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <selectedCategory.icon className={`h-6 w-6 ${selectedCategory.color}`} />
                  <h2 className="text-2xl font-bold">{selectedCategory.name}</h2>
                </div>
                <Button variant="outline" onClick={() => setSelectedCategory(null)}>
                  Back to Categories
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {selectedCategory.tests.map((test) => (
                  <Card key={test.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{test.name}</CardTitle>
                          <CardDescription className="mt-1">
                            Practice test for {selectedCategory.name.toLowerCase()}
                          </CardDescription>
                        </div>
                        <Badge className={getStatusColor(test.status)}>
                          {test.status === "available" ? "Available" : "Completed"}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center text-muted-foreground">
                            <Clock className="mr-2 h-4 w-4" />
                            {test.duration}
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <Target className="mr-2 h-4 w-4" />
                            {test.questions} questions
                          </div>
                          <div className="flex items-center col-span-2">
                            <Users className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span className={getDifficultyColor(test.difficulty)}>
                              {test.difficulty}
                            </span>
                          </div>
                        </div>

                        <div className="flex space-x-2">
                          {test.status === "available" ? (
                            <Button 
                              className="flex-1"
                              onClick={() => handleStartExam(test.id, "mock")}
                            >
                              <Play className="mr-2 h-4 w-4" />
                              Start Exam
                            </Button>
                          ) : (
                            <Button 
                              variant="outline" 
                              className="flex-1"
                              onClick={() => handleViewResults(test.id)}
                            >
                              <CheckCircle className="mr-2 h-4 w-4" />
                              View Results
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="assessments" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {assessments.map((assessment) => (
              <Card key={assessment.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{assessment.title}</CardTitle>
                      <CardDescription className="mt-1">{assessment.description}</CardDescription>
                    </div>
                    <Badge className={getStatusColor(assessment.status)}>
                      {assessment.status === "available" ? "Available" : "Completed"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {assessment.sections.map((section) => (
                        <Badge key={section} variant="outline" className="text-xs">
                          {section}
                        </Badge>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center text-muted-foreground">
                        <Clock className="mr-2 h-4 w-4" />
                        {assessment.duration}
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Target className="mr-2 h-4 w-4" />
                        {assessment.totalQuestions} questions
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Users className="mr-2 h-4 w-4" />
                        <span className={getDifficultyColor(assessment.difficulty)}>
                          {assessment.difficulty}
                        </span>
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Building className="mr-2 h-4 w-4" />
                        Due: {assessment.deadline}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      {assessment.status === "available" ? (
                        <Button 
                          className="flex-1"
                          onClick={() => handleStartExam(assessment.id, "assessment")}
                        >
                          <Play className="mr-2 h-4 w-4" />
                          Start Assessment
                        </Button>
                      ) : (
                        <>
                          <Button 
                            variant="outline" 
                            className="flex-1"
                            onClick={() => navigate(`/exam-history/${assessment.id}`)}
                          >
                            <History className="mr-2 h-4 w-4" />
                            View History
                          </Button>
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => handleViewResults(assessment.id)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="company" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {companyExams.map((exam) => (
              <Card key={exam.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <span className="text-xl font-bold text-primary">{exam.logo}</span>
                      </div>
                      <div>
                        <CardTitle className="text-lg">{exam.companyName}</CardTitle>
                        <CardDescription className="mt-1">{exam.description}</CardDescription>
                      </div>
                    </div>
                    <Badge className={getStatusColor(exam.status)}>
                      {exam.status === "available" ? "Available" : "Completed"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {exam.sections.map((section) => (
                        <Badge key={section} variant="outline" className="text-xs">
                          {section}
                        </Badge>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center text-muted-foreground">
                        <Clock className="mr-2 h-4 w-4" />
                        {exam.duration}
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Target className="mr-2 h-4 w-4" />
                        {exam.totalQuestions} questions
                      </div>
                      <div className="flex items-center text-muted-foreground col-span-2">
                        <Building className="mr-2 h-4 w-4" />
                        Deadline: {exam.deadline}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      {exam.status === "available" ? (
                        <Button 
                          className="flex-1"
                          onClick={() => handleStartExam(exam.id, "company")}
                        >
                          <Play className="mr-2 h-4 w-4" />
                          Start Exam
                        </Button>
                      ) : (
                        <>
                          <Button 
                            variant="outline" 
                            className="flex-1"
                            onClick={() => navigate(`/exam-history/${exam.id}`)}
                          >
                            <History className="mr-2 h-4 w-4" />
                            View History
                          </Button>
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => handleViewResults(exam.id)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
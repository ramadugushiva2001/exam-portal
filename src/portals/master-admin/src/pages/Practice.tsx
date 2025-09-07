import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Clock, 
  Target, 
  Play, 
  BarChart3,
  Brain,
  Code,
  Database,
  Layers,
  TrendingUp,
  Mic,
  FileText,
  Headphones,
  PenTool,
  Eye,
  CheckCircle,
  Calculator,
  Lightbulb,
  BookOpen,
  Cpu,
  ArrowLeft
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Practice() {
  const navigate = useNavigate();
  
  const practiceCategories = [
    {
      id: 1,
      title: "Arithmetic",
      icon: Calculator,
      description: "Practice mathematical calculations and problem-solving",
      progress: 75,
      tests: 15,
      avgScore: 85,
      color: "text-primary",
      category: "arithmetic",
      topics: [
        { id: 1, name: "Time and Distance", tests: 5 },
        { id: 2, name: "Percentage", tests: 4 },
        { id: 3, name: "Profit and Loss", tests: 3 },
        { id: 4, name: "Simple Interest", tests: 3 }
      ]
    },
    {
      id: 2,
      title: "Reasoning",
      icon: Lightbulb,
      description: "Logical reasoning, patterns, and analytical thinking",
      progress: 60,
      tests: 12,
      avgScore: 78,
      color: "text-info",
      category: "reasoning",
      topics: [
        { id: 5, name: "Logical Sequences", tests: 4 },
        { id: 6, name: "Pattern Recognition", tests: 3 },
        { id: 7, name: "Syllogisms", tests: 3 },
        { id: 8, name: "Analogies", tests: 2 }
      ]
    },
    {
      id: 3,
      title: "Verbal",
      icon: BookOpen,
      description: "Grammar, vocabulary, and language comprehension",
      progress: 40,
      tests: 10,
      avgScore: 72,
      color: "text-warning",
      category: "verbal",
      topics: [
        { id: 9, name: "Reading Comprehension", tests: 4 },
        { id: 10, name: "Grammar", tests: 3 },
        { id: 11, name: "Vocabulary", tests: 2 },
        { id: 12, name: "Sentence Correction", tests: 1 }
      ]
    },
    {
      id: 4,
      title: "Technical",
      icon: Cpu,
      description: "Programming concepts, algorithms, and technical knowledge",
      progress: 90,
      tests: 18,
      avgScore: 92,
      color: "text-success",
      category: "technical",
      topics: [
        { id: 13, name: "Data Structures", tests: 5 },
        { id: 14, name: "Algorithms", tests: 4 },
        { id: 15, name: "Database Concepts", tests: 4 },
        { id: 16, name: "Programming Fundamentals", tests: 5 }
      ]
    }
  ];

  const lsrwModules = [
    {
      id: 1,
      name: "Listening Skills",
      icon: Headphones,
      description: "Audio comprehension and listening exercises",
      topics: [
        { id: 1, name: "Audio Comprehension", tests: 4 },
        { id: 2, name: "Dialogue Understanding", tests: 3 },
        { id: 3, name: "Note Taking", tests: 3 },
        { id: 4, name: "Instructions Following", tests: 2 }
      ],
      color: "text-primary"
    },
    {
      id: 2,
      name: "Speaking Skills",
      icon: Mic,
      description: "Pronunciation, fluency, and oral communication",
      topics: [
        { id: 5, name: "Pronunciation Practice", tests: 4 },
        { id: 6, name: "Fluency Assessment", tests: 3 },
        { id: 7, name: "Presentation Skills", tests: 3 },
        { id: 8, name: "Conversational English", tests: 2 }
      ],
      color: "text-success"
    },
    {
      id: 3,
      name: "Reading Skills",
      icon: FileText,
      description: "Reading comprehension and speed reading",
      topics: [
        { id: 9, name: "Reading Comprehension", tests: 5 },
        { id: 10, name: "Speed Reading", tests: 3 },
        { id: 11, name: "Critical Reading", tests: 3 },
        { id: 12, name: "Skimming & Scanning", tests: 2 }
      ],
      color: "text-info"
    },
    {
      id: 4,
      name: "Writing Skills",
      icon: PenTool,
      description: "Essay writing, grammar, and composition",
      topics: [
        { id: 13, name: "Essay Writing", tests: 4 },
        { id: 14, name: "Grammar & Punctuation", tests: 3 },
        { id: 15, name: "Creative Writing", tests: 3 },
        { id: 16, name: "Technical Writing", tests: 2 }
      ],
      color: "text-warning"
    }
  ];

  const codingQuestions = [
    {
      id: 1,
      title: "Array and String Problems",
      difficulty: "Easy",
      questions: 25,
      description: "Basic array manipulations and string operations"
    },
    {
      id: 2,
      title: "Data Structures",
      difficulty: "Medium",
      questions: 20,
      description: "Linked lists, stacks, queues, and trees"
    },
    {
      id: 3,
      title: "Dynamic Programming",
      difficulty: "Hard",
      questions: 15,
      description: "Complex optimization problems"
    },
    {
      id: 4,
      title: "Graph Algorithms",
      difficulty: "Hard",
      questions: 12,
      description: "BFS, DFS, shortest path algorithms"
    }
  ];

  const recentPracticeTests = [
    {
      id: 1,
      name: "React Hooks Practice",
      category: "Programming",
      score: 88,
      timeSpent: "25 mins",
      date: "2024-01-20",
      status: "completed"
    },
    {
      id: 2,
      name: "SQL Joins & Subqueries",
      category: "Database",
      score: 76,
      timeSpent: "35 mins",
      date: "2024-01-19",
      status: "completed"
    },
    {
      id: 3,
      name: "Binary Tree Traversal",
      category: "Algorithms",
      score: 94,
      timeSpent: "28 mins",
      date: "2024-01-18",
      status: "completed"
    }
  ];

  const [selectedLSRWModule, setSelectedLSRWModule] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedLSRWTopic, setSelectedLSRWTopic] = useState(null);

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-success";
    if (score >= 80) return "text-info";
    if (score >= 70) return "text-warning";
    return "text-destructive";
  };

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

  const handleStartPractice = (testId: number, category?: string) => {
    if (category) {
      navigate(`/practice-platform/${testId}?category=${category}`);
    } else {
      navigate(`/exam-platform/${testId}?type=lsrw`);
    }
  };

  const handleStartCoding = (questionId: number) => {
    navigate(`/coding-environment/${questionId}`);
  };

  const handleViewResults = (testId: number) => {
    navigate(`/results?testId=${testId}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Practice Tests</h1>
          <p className="text-muted-foreground">Improve your skills with targeted practice sessions</p>
        </div>
        <Button>
          <TrendingUp className="mr-2 h-4 w-4" />
          View Analytics
        </Button>
      </div>

      <Tabs defaultValue="technical" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="technical">Technical Practice</TabsTrigger>
          <TabsTrigger value="lsrw">LSRW Practice</TabsTrigger>
          <TabsTrigger value="coding">Coding Questions</TabsTrigger>
        </TabsList>

        <TabsContent value="technical" className="space-y-6">
          {!selectedCategory ? (
            <>
              {/* Overall Progress */}
              <Card>
                <CardHeader>
                  <CardTitle>Your Practice Journey</CardTitle>
                  <CardDescription>Track your progress across different skill areas</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">47</div>
                      <p className="text-sm text-muted-foreground">Tests Completed</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-success">82%</div>
                      <p className="text-sm text-muted-foreground">Average Score</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-info">18hrs</div>
                      <p className="text-sm text-muted-foreground">Time Practiced</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-warning">4</div>
                      <p className="text-sm text-muted-foreground">Categories</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Practice Categories */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {practiceCategories.map((category) => (
                  <Card key={category.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-muted">
                          <category.icon className={`h-6 w-6 ${category.color}`} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{category.title}</CardTitle>
                          <CardDescription>{category.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{category.progress}%</span>
                        </div>
                        <Progress value={category.progress} className="h-2" />
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center text-muted-foreground">
                          <Target className="mr-2 h-4 w-4" />
                          {category.tests} tests
                        </div>
                        <div className="flex items-center">
                          <BarChart3 className="mr-2 h-4 w-4 text-muted-foreground" />
                          <span className={getScoreColor(category.avgScore)}>
                            {category.avgScore}% avg
                          </span>
                        </div>
                      </div>

                      <Button 
                        className="w-full"
                        onClick={() => setSelectedCategory(category)}
                      >
                        <Target className="mr-2 h-4 w-4" />
                        View Tests
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          ) : !selectedTopic ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <selectedCategory.icon className={`h-6 w-6 ${selectedCategory.color}`} />
                  <h2 className="text-2xl font-bold">{selectedCategory.title} Topics</h2>
                </div>
                <Button variant="outline" onClick={() => setSelectedCategory(null)}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Categories
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {selectedCategory.topics.map((topic) => (
                  <Card key={topic.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">{topic.name}</CardTitle>
                      <CardDescription>{topic.tests} tests available</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button 
                        className="w-full"
                        onClick={() => setSelectedTopic(topic)}
                      >
                        <Target className="mr-2 h-4 w-4" />
                        View Tests
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <selectedCategory.icon className={`h-6 w-6 ${selectedCategory.color}`} />
                  <h2 className="text-2xl font-bold">{selectedTopic.name} Tests</h2>
                </div>
                <Button variant="outline" onClick={() => setSelectedTopic(null)}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Topics
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: selectedTopic.tests }, (_, i) => (
                  <Card key={i + 1} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">Test {i + 1}</CardTitle>
                          <CardDescription className="mt-1">
                            Practice with immediate feedback
                          </CardDescription>
                        </div>
                        <Badge className="bg-primary text-primary-foreground">
                          Available
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center text-muted-foreground">
                            <Clock className="mr-2 h-4 w-4" />
                            ~10 mins
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <Target className="mr-2 h-4 w-4" />
                            5 questions
                          </div>
                        </div>

                        <Button 
                          className="w-full"
                          onClick={() => handleStartPractice(i + 1, selectedCategory.category)}
                        >
                          <Play className="mr-2 h-4 w-4" />
                          Start Practice
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Recent Practice Tests */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Practice Tests</CardTitle>
              <CardDescription>Your latest practice session results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPracticeTests.map((test) => (
                  <div key={test.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border rounded-lg gap-4">
                    <div className="flex items-center space-x-4">
                      <div className="h-2 w-2 rounded-full bg-success"></div>
                      <div>
                        <h4 className="font-medium text-foreground">{test.name}</h4>
                        <p className="text-sm text-muted-foreground">{test.category}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <p className={`font-medium ${getScoreColor(test.score)}`}>{test.score}%</p>
                        <p className="text-muted-foreground">Score</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-foreground">{test.timeSpent}</p>
                        <p className="text-muted-foreground">Time</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-foreground">{test.date}</p>
                        <p className="text-muted-foreground">Date</p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleViewResults(test.id)}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        Review
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lsrw" className="space-y-6">
          {!selectedLSRWModule ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {lsrwModules.map((module) => (
                <Card key={module.id} className="hover:shadow-md transition-shadow cursor-pointer group">
                  <CardHeader className="text-center">
                    <div className="mx-auto p-3 rounded-lg bg-muted group-hover:bg-primary/10 transition-colors">
                      <module.icon className={`h-8 w-8 ${module.color}`} />
                    </div>
                    <CardTitle className="text-lg">{module.name}</CardTitle>
                    <CardDescription className="text-center">{module.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="space-y-3">
                      <div className="text-sm text-muted-foreground">
                        {module.topics.length} topics available
                      </div>
                      <Button 
                        className="w-full" 
                        onClick={() => setSelectedLSRWModule(module)}
                      >
                        <Target className="mr-2 h-4 w-4" />
                        View Tests
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : !selectedLSRWTopic ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <selectedLSRWModule.icon className={`h-6 w-6 ${selectedLSRWModule.color}`} />
                  <h2 className="text-2xl font-bold">{selectedLSRWModule.name} Topics</h2>
                </div>
                <Button variant="outline" onClick={() => setSelectedLSRWModule(null)}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Modules
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {selectedLSRWModule.topics.map((topic) => (
                  <Card key={topic.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">{topic.name}</CardTitle>
                      <CardDescription>{topic.tests} tests available</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button 
                        className="w-full"
                        onClick={() => setSelectedLSRWTopic(topic)}
                      >
                        <Target className="mr-2 h-4 w-4" />
                        View Tests
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <selectedLSRWModule.icon className={`h-6 w-6 ${selectedLSRWModule.color}`} />
                  <h2 className="text-2xl font-bold">{selectedLSRWTopic.name} Tests</h2>
                </div>
                <Button variant="outline" onClick={() => setSelectedLSRWTopic(null)}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Topics
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: selectedLSRWTopic.tests }, (_, i) => (
                  <Card key={i + 1} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">Test {i + 1}</CardTitle>
                          <CardDescription className="mt-1">
                            LSRW practice with instant feedback
                          </CardDescription>
                        </div>
                        <Badge className="bg-primary text-primary-foreground">
                          Available
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center text-muted-foreground">
                            <Clock className="mr-2 h-4 w-4" />
                            ~15 mins
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <Target className="mr-2 h-4 w-4" />
                            8 questions
                          </div>
                        </div>

                        <Button 
                          className="w-full"
                          onClick={() => handleStartPractice(i + 1, "lsrw")}
                        >
                          <Play className="mr-2 h-4 w-4" />
                          Start Practice
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="coding" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Coding Questions</CardTitle>
              <CardDescription>Practice coding problems with integrated development environment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {codingQuestions.map((question) => (
                  <Card key={question.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{question.title}</CardTitle>
                          <CardDescription className="mt-1">{question.description}</CardDescription>
                        </div>
                        <Badge className={getDifficultyColor(question.difficulty)}>
                          {question.difficulty}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center text-muted-foreground text-sm">
                          <Code className="mr-2 h-4 w-4" />
                          {question.questions} problems
                        </div>

                        <Button 
                          className="w-full"
                          onClick={() => handleStartCoding(question.id)}
                        >
                          <Code className="mr-2 h-4 w-4" />
                          Start Practice
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
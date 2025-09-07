import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, 
  Sparkles, 
  Clock, 
  Target,
  Play,
  RefreshCw,
  TrendingUp,
  Zap,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export default function AIAssessment() {
  const aiTestRequests = [
    {
      id: 1,
      title: "Full Stack Development Assessment",
      description: "Comprehensive AI evaluation of React, Node.js, and database skills",
      status: "completed",
      score: 87,
      requestDate: "2024-01-18",
      completionDate: "2024-01-20",
      duration: "120 mins",
      topics: ["React", "Node.js", "MongoDB", "Authentication"]
    },
    {
      id: 2,
      title: "Machine Learning Fundamentals",
      description: "AI-powered assessment of ML concepts and Python implementation",
      status: "in_progress",
      score: null,
      requestDate: "2024-01-22",
      completionDate: null,
      duration: "90 mins",
      topics: ["Python", "Scikit-learn", "Data Analysis", "Algorithms"]
    },
    {
      id: 3,
      title: "System Architecture Design",
      description: "Advanced assessment of scalable system design principles",
      status: "pending",
      score: null,
      requestDate: "2024-01-23",
      completionDate: null,
      duration: "150 mins",
      topics: ["Microservices", "Load Balancing", "Caching", "Database Design"]
    }
  ];

  const skillAssessment = [
    { skill: "Problem Solving", level: 85, trend: "up" },
    { skill: "Code Quality", level: 78, trend: "stable" },
    { skill: "System Design", level: 72, trend: "up" },
    { skill: "Communication", level: 88, trend: "down" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-success text-success-foreground";
      case "in_progress": return "bg-warning text-warning-foreground";
      case "pending": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="h-4 w-4" />;
      case "in_progress": return <RefreshCw className="h-4 w-4 animate-spin" />;
      case "pending": return <AlertCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-success";
    if (score >= 80) return "text-info";
    if (score >= 70) return "text-warning";
    return "text-destructive";
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Assessment</h1>
          <p className="text-muted-foreground">
            Get personalized evaluations powered by artificial intelligence
          </p>
        </div>
        <Button>
          <Brain className="mr-2 h-4 w-4" />
          Request New Assessment
        </Button>
      </div>

      {/* AI Features */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <CardTitle className="text-primary">AI-Powered Features</CardTitle>
          </div>
          <CardDescription>
            Experience next-generation assessment with our advanced AI technology
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Adaptive Testing</h4>
                <p className="text-sm text-muted-foreground">Questions adjust to your skill level</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Instant Feedback</h4>
                <p className="text-sm text-muted-foreground">Real-time analysis and suggestions</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Growth Tracking</h4>
                <p className="text-sm text-muted-foreground">Monitor your skill development</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Skill Assessment */}
      <Card>
        <CardHeader>
          <CardTitle>AI Skill Analysis</CardTitle>
          <CardDescription>Your current competency levels based on AI evaluation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {skillAssessment.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{skill.skill}</span>
                  <div className="flex items-center space-x-2">
                    <span className={getScoreColor(skill.level)}>{skill.level}%</span>
                    <TrendingUp className={`h-4 w-4 ${
                      skill.trend === 'up' ? 'text-success' : 
                      skill.trend === 'down' ? 'text-destructive' : 'text-muted-foreground'
                    }`} />
                  </div>
                </div>
                <Progress value={skill.level} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Assessment Requests */}
      <div className="space-y-4">
        {aiTestRequests.map((request) => (
          <Card key={request.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{request.title}</CardTitle>
                  <CardDescription className="mt-1">{request.description}</CardDescription>
                </div>
                <Badge className={getStatusColor(request.status)}>
                  {getStatusIcon(request.status)}
                  <span className="ml-1 capitalize">{request.status.replace('_', ' ')}</span>
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center text-muted-foreground">
                    <Clock className="mr-2 h-4 w-4" />
                    {request.duration}
                  </div>
                  <div>
                    <span className="text-muted-foreground">Requested:</span>
                    <span className="ml-1 font-medium">{request.requestDate}</span>
                  </div>
                  {request.completionDate && (
                    <div>
                      <span className="text-muted-foreground">Completed:</span>
                      <span className="ml-1 font-medium">{request.completionDate}</span>
                    </div>
                  )}
                  {request.score && (
                    <div>
                      <span className="text-muted-foreground">Score:</span>
                      <span className={`ml-1 font-medium ${getScoreColor(request.score)}`}>
                        {request.score}%
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {request.topics.map((topic, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>

                <div className="flex space-x-2">
                  {request.status === "pending" && (
                    <Button>
                      <Play className="mr-2 h-4 w-4" />
                      Start Assessment
                    </Button>
                  )}
                  {request.status === "in_progress" && (
                    <Button variant="outline">
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Continue
                    </Button>
                  )}
                  {request.status === "completed" && (
                    <Button variant="outline">
                      <TrendingUp className="mr-2 h-4 w-4" />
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
  );
}
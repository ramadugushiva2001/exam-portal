import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Mic,
  BookOpen,
  PenTool,
  Volume2,
  Upload,
  Play,
  BarChart3,
  Target,
  Clock,
  TrendingUp,
  CheckCircle,
  RefreshCw
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function LSRW() {
  const navigate = useNavigate();
  const lsrwSkills = [
    {
      skill: "Listening",
      icon: Volume2,
      score: 82,
      level: "Advanced",
      progress: 82,
      color: "text-primary"
    },
    {
      skill: "Speaking",
      icon: Mic,
      score: 76,
      level: "Intermediate",
      progress: 76,
      color: "text-info"
    },
    {
      skill: "Reading",
      icon: BookOpen,
      score: 89,
      level: "Advanced",
      progress: 89,
      color: "text-success"
    },
    {
      skill: "Writing",
      icon: PenTool,
      score: 74,
      level: "Intermediate",
      progress: 74,
      color: "text-warning"
    }
  ];

  const recentAssessments = [
    {
      id: 1,
      type: "Listening",
      title: "Audio Comprehension Test",
      score: 78,
      feedback: "Good understanding of spoken English, work on accent recognition",
      date: "2024-01-20",
      status: "completed"
    },
    {
      id: 2,
      type: "Speaking",
      title: "Oral Fluency Assessment",
      score: 85,
      feedback: "Clear pronunciation, natural flow of speech",
      date: "2024-01-18",
      status: "completed"
    },
    {
      id: 3,
      type: "Reading",
      title: "Text Comprehension",
      score: 92,
      feedback: "Excellent reading speed and understanding",
      date: "2024-01-16",
      status: "completed"
    },
    {
      id: 4,
      type: "Writing",
      title: "Essay Writing Task",
      score: null,
      feedback: null,
      date: "2024-01-22",
      status: "in_progress"
    }
  ];

  const swotAnalysis = {
    strengths: ["Technical vocabulary", "Reading comprehension", "Written grammar"],
    weaknesses: ["Pronunciation", "Speaking fluency", "Complex sentence structure"],
    opportunities: ["Group discussions", "Presentation skills", "Interview preparation"],
    threats: ["Time pressure in speaking", "Accent clarity", "Confidence issues"]
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-success";
    if (score >= 75) return "text-info";
    if (score >= 65) return "text-warning";
    return "text-destructive";
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Advanced": return "text-success";
      case "Intermediate": return "text-info";
      case "Beginner": return "text-warning";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">LSRW Assessment</h1>
          <p className="text-muted-foreground">
            Improve your Listening, Speaking, Reading, and Writing skills
          </p>
        </div>
      </div>

      {/* LSRW Skills Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {lsrwSkills.map((skill, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <skill.icon className={`h-6 w-6 ${skill.color}`} />
                <Badge variant="outline" className={getLevelColor(skill.level)}>
                  {skill.level}
                </Badge>
              </div>
              <CardTitle className="text-lg">{skill.skill}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="text-center">
                  <div className={`text-2xl font-bold ${getScoreColor(skill.score)}`}>
                    {skill.score}%
                  </div>
                  <p className="text-sm text-muted-foreground">Current Score</p>
                </div>
                <Progress value={skill.progress} className="h-2" />
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => navigate(`/practice?category=lsrw&skill=${skill.skill.toLowerCase()}`)}
                >
                  <Play className="mr-2 h-4 w-4" />
                  Practice
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="assessments" className="space-y-6">
        <TabsList>
          <TabsTrigger value="assessments">Assessments</TabsTrigger>
          <TabsTrigger value="swot">SWOT Analysis</TabsTrigger>
          <TabsTrigger value="practice">Practice</TabsTrigger>
        </TabsList>

        <TabsContent value="assessments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Assessments</CardTitle>
              <CardDescription>Your latest LSRW assessment results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAssessments.map((assessment) => (
                  <div key={assessment.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`h-2 w-2 rounded-full ${
                        assessment.status === 'completed' ? 'bg-success' : 'bg-warning'
                      }`}></div>
                      <div>
                        <h4 className="font-medium text-foreground">{assessment.title}</h4>
                        <p className="text-sm text-muted-foreground">{assessment.type}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6">
                      {assessment.score && (
                        <div className="text-center">
                          <p className={`font-medium ${getScoreColor(assessment.score)}`}>
                            {assessment.score}%
                          </p>
                          <p className="text-xs text-muted-foreground">Score</p>
                        </div>
                      )}
                      <div className="text-center">
                        <p className="font-medium text-foreground">{assessment.date}</p>
                        <p className="text-xs text-muted-foreground">Date</p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => assessment.status === 'completed' 
                          ? navigate(`/results?assessmentId=${assessment.id}`) 
                          : navigate(`/lsrw-assessment/${assessment.id}`)
                        }
                      >
                        {assessment.status === 'completed' ? (
                          <>
                            <BarChart3 className="mr-2 h-4 w-4" />
                            View Details
                          </>
                        ) : (
                          <>
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Continue
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="swot" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-success">Strengths</CardTitle>
                <CardDescription>Your communication strengths</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {swotAnalysis.strengths.map((strength, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span className="text-sm">{strength}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-destructive">Weaknesses</CardTitle>
                <CardDescription>Areas for improvement</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {swotAnalysis.weaknesses.map((weakness, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Target className="h-4 w-4 text-destructive" />
                      <span className="text-sm">{weakness}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-info">Opportunities</CardTitle>
                <CardDescription>Growth opportunities</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {swotAnalysis.opportunities.map((opportunity, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-info" />
                      <span className="text-sm">{opportunity}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-warning">Threats</CardTitle>
                <CardDescription>Potential challenges</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {swotAnalysis.threats.map((threat, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-warning" />
                      <span className="text-sm">{threat}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="practice" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Speaking Practice</CardTitle>
                <CardDescription>Upload audio recordings for AI analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  className="w-full"
                  onClick={() => navigate("/practice?category=lsrw&skill=speaking&mode=record")}
                >
                  <Mic className="mr-2 h-4 w-4" />
                  Record Speaking
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => navigate("/practice?category=lsrw&skill=speaking&mode=upload")}
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Audio File
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Writing Practice</CardTitle>
                <CardDescription>Submit text for AI feedback</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  className="w-full"
                  onClick={() => navigate("/practice?category=lsrw&skill=writing&mode=task")}
                >
                  <PenTool className="mr-2 h-4 w-4" />
                  Start Writing Task
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => navigate("/practice?category=lsrw&skill=writing&mode=upload")}
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Document
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Listening Practice</CardTitle>
                <CardDescription>Audio comprehension exercises</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  className="w-full"
                  onClick={() => navigate("/practice?category=lsrw&skill=listening")}
                >
                  <Volume2 className="mr-2 h-4 w-4" />
                  Start Listening Test
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Reading Practice</CardTitle>
                <CardDescription>Text comprehension and analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  className="w-full"
                  onClick={() => navigate("/practice?category=lsrw&skill=reading")}
                >
                  <BookOpen className="mr-2 h-4 w-4" />
                  Start Reading Test
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
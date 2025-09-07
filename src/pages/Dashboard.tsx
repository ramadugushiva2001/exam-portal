import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  FileText, 
  TrendingUp, 
  Clock, 
  Target, 
  Play, 
  RotateCcw,
  BarChart3,
  Users 
} from "lucide-react";

export default function Dashboard() {
  const stats = [
    {
      title: "Assigned Exams",
      value: "12",
      description: "Available to take",
      icon: FileText,
      color: "text-primary"
    },
    {
      title: "Practice Complete",
      value: "75%",
      description: "Practice tests done",
      icon: TrendingUp,
      color: "text-success"
    },
    {
      title: "Upcoming Deadlines",
      value: "3",
      description: "Due this week",
      icon: Clock,
      color: "text-warning"
    },
    {
      title: "Average Score",
      value: "85%",
      description: "Overall performance",
      icon: Target,
      color: "text-info"
    }
  ];

  const recentExams = [
    { name: "Database Management", type: "Practice", status: "Completed", score: "92%" },
    { name: "React Fundamentals", type: "AI Assessment", status: "In Progress", score: "-" },
    { name: "System Design", type: "Company Test", status: "Pending", score: "-" },
    { name: "Data Structures", type: "Practice", status: "Completed", score: "78%" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-6">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Welcome back, John! 👋
        </h1>
        <p className="text-muted-foreground">
          Ready to boost your knowledge? You have 3 exams due this week.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Exams</CardTitle>
            <CardDescription>Your latest exam activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentExams.map((exam, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                    <div>
                      <p className="font-medium text-foreground">{exam.name}</p>
                      <p className="text-sm text-muted-foreground">{exam.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{exam.score}</p>
                    <p className={`text-xs ${
                      exam.status === 'Completed' ? 'text-success' :
                      exam.status === 'In Progress' ? 'text-warning' :
                      'text-muted-foreground'
                    }`}>
                      {exam.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Learning Progress</CardTitle>
          <CardDescription>Track your progress across different areas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Technical Skills</span>
                <span className="text-sm text-muted-foreground">85%</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Communication</span>
                <span className="text-sm text-muted-foreground">72%</span>
              </div>
              <Progress value={72} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Problem Solving</span>
                <span className="text-sm text-muted-foreground">91%</span>
              </div>
              <Progress value={91} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
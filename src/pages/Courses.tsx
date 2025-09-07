import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen,
  Clock,
  Users,
  Star,
  PlayCircle,
  Award,
  Rocket,
  Construction
} from "lucide-react";

export default function Courses() {
  const upcomingFeatures = [
    {
      title: "Interactive Video Lectures",
      description: "High-quality video content with interactive quizzes and note-taking",
      icon: PlayCircle,
      status: "In Development"
    },
    {
      title: "Faculty Assignment System",
      description: "Connect with qualified instructors for personalized guidance",
      icon: Users,
      status: "Planning"
    },
    {
      title: "Progress Tracking",
      description: "Detailed analytics on your learning journey and skill development",
      icon: Clock,
      status: "In Development"
    },
    {
      title: "Certification Program",
      description: "Earn recognized certificates upon course completion",
      icon: Award,
      status: "Planning"
    }
  ];

  const courseCategories = [
    {
      title: "Programming Fundamentals",
      description: "Learn the basics of programming with hands-on projects",
      courses: 12,
      students: 1250,
      rating: 4.8
    },
    {
      title: "Web Development",
      description: "Full-stack web development from frontend to backend",
      courses: 8,
      students: 890,
      rating: 4.9
    },
    {
      title: "Data Science",
      description: "Data analysis, machine learning, and statistical modeling",
      courses: 6,
      students: 654,
      rating: 4.7
    },
    {
      title: "System Design",
      description: "Design scalable and robust software systems",
      courses: 4,
      students: 432,
      rating: 4.6
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Courses</h1>
          <p className="text-muted-foreground">
            Structured learning paths to boost your knowledge
          </p>
        </div>
      </div>

      {/* Coming Soon Banner */}
      <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Rocket className="h-6 w-6 text-primary" />
            <CardTitle className="text-primary">Coming Soon!</CardTitle>
          </div>
          <CardDescription>
            We're working hard to bring you an amazing learning experience with comprehensive courses and expert instruction.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <Construction className="h-8 w-8 text-primary" />
            <div>
              <h3 className="font-semibold text-foreground">Course Platform in Development</h3>
              <p className="text-sm text-muted-foreground">
                Our team is building a comprehensive learning management system with video lectures, assignments, and progress tracking.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Features */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">What's Coming</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {upcomingFeatures.map((feature, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </div>
                  <Badge variant="outline">{feature.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Planned Course Categories */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Planned Course Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courseCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                    <CardDescription className="mt-1">{category.description}</CardDescription>
                  </div>
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-xl font-bold text-primary">{category.courses}</div>
                    <p className="text-muted-foreground">Courses</p>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-info">{category.students}</div>
                    <p className="text-muted-foreground">Students</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <Star className="h-4 w-4 text-warning fill-current" />
                      <span className="text-xl font-bold text-warning">{category.rating}</span>
                    </div>
                    <p className="text-muted-foreground">Rating</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle>Stay Updated</CardTitle>
          <CardDescription>
            Be the first to know when our course platform launches
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-muted-foreground">
            We'll notify you as soon as our comprehensive learning platform is ready with:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center justify-center space-x-2">
              <PlayCircle className="h-4 w-4 text-primary" />
              <span>Video Lectures</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Users className="h-4 w-4 text-primary" />
              <span>Expert Instructors</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Award className="h-4 w-4 text-primary" />
              <span>Certificates</span>
            </div>
          </div>
          <Button size="lg">
            <BookOpen className="mr-2 h-4 w-4" />
            Get Notified
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
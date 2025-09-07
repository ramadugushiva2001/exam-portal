
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatsCard } from '@/components/ui/stats-card';
import { 
  Users, 
  Building2, 
  BookOpen, 
  BarChart3, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';

const Dashboard = () => {
  const [stats] = useState({
    totalColleges: 15,
    totalStudents: 3000,
    activeExams: 12,
    completedTests: 240,
    pendingRequests: 8,
    newCollegesThisMonth: 3
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="text-sm text-muted-foreground">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Colleges"
          value={stats.totalColleges}
          icon={Building2}
          trend={{ value: 12, isPositive: true }}
          className="hover:shadow-lg transition-shadow"
        />
        <StatsCard
          title="Total Students"
          value={stats.totalStudents.toLocaleString()}
          icon={Users}
          trend={{ value: 8, isPositive: true }}
          className="hover:shadow-lg transition-shadow"
        />
        <StatsCard
          title="Active Exams"
          value={stats.activeExams}
          icon={BookOpen}
          trend={{ value: 5, isPositive: true }}
          className="hover:shadow-lg transition-shadow"
        />
        <StatsCard
          title="Completed Tests"
          value={stats.completedTests.toLocaleString()}
          icon={BarChart3}
          trend={{ value: 15, isPositive: true }}
          className="hover:shadow-lg transition-shadow"
        />
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Pending Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
              <div>
                <p className="font-medium">AI Test Requests</p>
                <p className="text-sm text-muted-foreground">{stats.pendingRequests} pending approval</p>
              </div>
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <p className="font-medium">New College Applications</p>
                <p className="text-sm text-muted-foreground">{stats.newCollegesThisMonth} this month</p>
              </div>
              <Building2 className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <p className="font-medium">Tests Completed Today</p>
                <p className="text-sm text-muted-foreground">47 tests completed</p>
              </div>
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Platform Growth
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>College Growth</span>
                <span className="text-green-600">+12% this month</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Student Enrollment</span>
                <span className="text-blue-600">+8% this month</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Test Completion Rate</span>
                <span className="text-purple-600">+15% this month</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Platform Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 border-l-4 border-blue-500 bg-blue-50/50">
              <Building2 className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium">New college registered</p>
                <p className="text-xs text-muted-foreground">Chennai Institute of Technology joined the platform</p>
                <p className="text-xs text-muted-foreground">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 border-l-4 border-green-500 bg-green-50/50">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium">AI test request approved</p>
                <p className="text-xs text-muted-foreground">Data Structures test for MIT College approved</p>
                <p className="text-xs text-muted-foreground">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 border-l-4 border-purple-500 bg-purple-50/50">
              <BookOpen className="h-5 w-5 text-purple-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium">New exam created</p>
                <p className="text-xs text-muted-foreground">TCS Assessment Test added to company-specific exams</p>
                <p className="text-xs text-muted-foreground">6 hours ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;

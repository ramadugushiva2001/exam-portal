import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  MessageSquarePlus, 
  ClipboardCheck, 
  BarChart3,
  FileText,
  Users,
  CheckCircle,
  Clock
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import plantechXLogo from '../assets/plantechx-logo-new.png';
import plantechXText from '../assets/plantechx-text-new.png';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { tests, students } = useApp();
  const navigate = useNavigate();

  const stats = [
    {
      title: 'Total Tests Created',
      value: tests.length.toString(),
      icon: FileText,
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100'
    },
    {
      title: 'Tests Assigned',
      value: tests.filter(t => t.assigned).length.toString(),
      icon: CheckCircle,
      gradient: 'from-green-500 to-green-600',
      bgGradient: 'from-green-50 to-green-100'
    },
    {
      title: 'Tests Approved',
      value: '12',
      icon: ClipboardCheck,
      gradient: 'from-purple-500 to-purple-600',
      bgGradient: 'from-purple-50 to-purple-100'
    },
    {
      title: 'Students Assigned',
      value: students.length.toString(),
      icon: Users,
      gradient: 'from-orange-500 to-orange-600',
      bgGradient: 'from-orange-50 to-orange-100'
    }
  ];

  const quickActions = [
    {
      title: 'Create Test',
      description: 'Design new assessments for your students',
      icon: Plus,
      path: '/create-test',
      color: 'primary'
    },
    {
      title: 'Request Test',
      description: 'Submit a test request to administration',
      icon: MessageSquarePlus,
      path: '/test-request',
      color: 'secondary'
    },
    {
      title: 'Evaluate Tests',
      description: 'Review and grade student submissions',
      icon: ClipboardCheck,
      path: '/evaluation',
      color: 'success'
    },
    {
      title: 'View Reports',
      description: 'Analyze student performance metrics',
      icon: BarChart3,
      path: '/student-progress',
      color: 'warning'
    }
  ];

  const recentActivities = [
    {
      action: 'Created test',
      item: 'Data Structures Fundamentals',
      time: '2 hours ago',
      icon: Plus
    },
    {
      action: 'Assigned test',
      item: 'Database Lab Assessment',
      time: '5 hours ago',
      icon: CheckCircle
    },
    {
      action: 'Evaluated submissions',
      item: 'Algorithm Analysis Quiz',
      time: '1 day ago',
      icon: ClipboardCheck
    }
  ];

  return (
    <div className="space-y-8 fade-in">
      {/* Header with notifications and profile */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <img src={plantechXLogo} alt="PlantechX Logo" className="w-12 h-12" />
          <div>
            <img src={plantechXText} alt="PlantechX" className="h-8" />
            <p className="text-muted-foreground">Ready to manage your academic assessments today?</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => navigate('/announcements')}
            className="relative p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
            </svg>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
          </button>
          <button 
            onClick={() => navigate('/profile')}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Users className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary via-primary-hover to-accent p-8 rounded-xl text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user?.name?.split(' ')[1] || 'Professor'}! 👋
            </h1>
            <p className="text-blue-100 text-lg">
              Ready to manage your academic assessments today?
            </p>
          </div>
          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <Clock className="w-8 h-8 mb-2" />
              <p className="text-sm">Today's Date</p>
              <p className="font-semibold">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card-stat slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.bgGradient}`}>
                  <Icon className={`w-6 h-6 bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <div
                  key={index}
                  onClick={() => navigate(action.path)}
                  className="card-academic p-6 cursor-pointer hover:scale-105 transition-all duration-200 slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${
                      action.color === 'primary' ? 'bg-primary/10 text-primary' :
                      action.color === 'secondary' ? 'bg-secondary text-secondary-foreground' :
                      action.color === 'success' ? 'bg-success/10 text-success' :
                      'bg-warning/10 text-warning'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{action.title}</h3>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Recent Activity</h2>
          <div className="card-academic p-6">
            <div className="space-y-4">
              {recentActivities.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {activity.action}: <span className="text-primary">{activity.item}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
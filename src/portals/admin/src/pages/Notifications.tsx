
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Bell, 
  Plus, 
  Send, 
  Eye,
  Users,
  Building2,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import CollegeSelector from '@/components/common/CollegeSelector';

const Notifications = () => {
  const [selectedAudience, setSelectedAudience] = useState('');
  const [selectedCollege, setSelectedCollege] = useState('all');
  const [selectedRole, setSelectedRole] = useState('');
  const [notificationTitle, setNotificationTitle] = useState('');
  const [notificationMessage, setNotificationMessage] = useState('');

  // Mock data
  const sentNotifications = [
    {
      id: 1,
      title: "New Practice Tests Available",
      message: "Check out the latest arithmetic and reasoning practice tests...",
      audience: "All Colleges",
      targetRole: "Students",
      sentDate: "2024-01-15",
      sentTime: "10:30 AM",
      status: "Delivered",
      totalRecipients: 2450,
      readCount: 1876
    },
    {
      id: 2,
      title: "System Maintenance Notice",
      message: "The platform will undergo maintenance on Sunday...",
      audience: "All Colleges",
      targetRole: "All Users",
      sentDate: "2024-01-14",
      sentTime: "2:15 PM",
      status: "Delivered",
      totalRecipients: 3200,
      readCount: 2890
    },
    {
      id: 3,
      title: "New Course Assignment",
      message: "A new Full Stack Development course has been assigned...",
      audience: "MIT College of Engineering",
      targetRole: "Students",
      sentDate: "2024-01-13",
      sentTime: "9:45 AM",
      status: "Delivered",
      totalRecipients: 180,
      readCount: 156
    },
    {
      id: 4,
      title: "Exam Schedule Update",
      message: "Please note the updated schedule for upcoming assessments...",
      audience: "Delhi Technical University",
      targetRole: "Faculty",
      sentDate: "2024-01-12",
      sentTime: "4:20 PM",
      status: "Pending",
      totalRecipients: 45,
      readCount: 0
    }
  ];

  const colleges = [
    "MIT College of Engineering",
    "Delhi Technical University",
    "Chennai Institute of Technology"
  ];

  const roles = ["All Users", "Students", "Faculty", "Admin"];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'Pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'Failed': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const handleSendNotification = () => {
    // Handle notification sending logic here
    console.log('Sending notification:', {
      title: notificationTitle,
      message: notificationMessage,
      audience: selectedAudience,
      college: selectedCollege,
      role: selectedRole
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Bell className="h-8 w-8" />
            Notification Center
          </h1>
          <CollegeSelector
            value={selectedCollege}
            onChange={setSelectedCollege}
            className="w-64"
          />
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Notification
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Notification</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Notification Title</label>
                <Input
                  placeholder="Enter notification title..."
                  value={notificationTitle}
                  onChange={(e) => setNotificationTitle(e.target.value)}
                />
              </div>
              
              <div>
                <label className="text-sm font-medium">Message</label>
                <Textarea
                  placeholder="Enter your notification message..."
                  value={notificationMessage}
                  onChange={(e) => setNotificationMessage(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Target Audience</label>
                  <Select value={selectedAudience} onValueChange={setSelectedAudience}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select audience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Colleges</SelectItem>
                      <SelectItem value="specific">Specific College</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {selectedAudience === 'specific' && (
                  <div>
                    <label className="text-sm font-medium">Select College</label>
                    <CollegeSelector
                      value={selectedCollege}
                      onChange={setSelectedCollege}
                      placeholder="Choose college"
                    />
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium">Target Role</label>
                  <Select value={selectedRole} onValueChange={setSelectedRole}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline">Cancel</Button>
                <Button onClick={handleSendNotification}>
                  <Send className="h-4 w-4 mr-2" />
                  Send Notification
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Notification Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Sent</p>
                <p className="text-2xl font-bold">{sentNotifications.length}</p>
              </div>
              <Send className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Delivered</p>
                <p className="text-2xl font-bold">{sentNotifications.filter(n => n.status === 'Delivered').length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Recipients</p>
                <p className="text-2xl font-bold">{sentNotifications.reduce((sum, n) => sum + n.totalRecipients, 0)}</p>
              </div>
              <Users className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Read Rate</p>
                <p className="text-2xl font-bold">
                  {Math.round((sentNotifications.reduce((sum, n) => sum + n.readCount, 0) / 
                    sentNotifications.reduce((sum, n) => sum + n.totalRecipients, 0)) * 100)}%
                </p>
              </div>
              <Eye className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sent Notifications List */}
      <Card>
        <CardHeader>
          <CardTitle>Sent Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sentNotifications.map((notification) => (
              <Card key={notification.id} className="border-l-4 border-l-primary">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold">{notification.title}</h3>
                        <Badge className={getStatusColor(notification.status)}>
                          {notification.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {notification.message}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Building2 className="h-3 w-3" />
                          {notification.audience}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {notification.targetRole}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {notification.sentDate}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {notification.sentTime}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        {notification.readCount}/{notification.totalRecipients}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {Math.round((notification.readCount / notification.totalRecipients) * 100)}% read
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Notifications;

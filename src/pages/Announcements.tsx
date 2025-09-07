import React, { useState } from 'react';
import { Bell, Calendar, User, AlertCircle, CheckCircle, Info, Clock } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

interface Announcement {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  from: string;
  role: 'Master Admin' | 'Admin';
  date: string;
  time: string;
  isRead: boolean;
  priority: 'high' | 'medium' | 'low';
}

const Announcements: React.FC = () => {
  const { toast } = useToast();
  const [filter, setFilter] = useState<'all' | 'unread' | 'high'>('all');

  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: '1',
      title: 'Test Request Approved',
      message: 'Your test request for Advanced Mathematics has been approved and scheduled for next week.',
      type: 'success',
      from: 'Dr. Sarah Johnson',
      role: 'Master Admin',
      date: '2024-01-15',
      time: '10:30 AM',
      isRead: false,
      priority: 'high'
    },
    {
      id: '2',
      title: 'System Maintenance Notice',
      message: 'The portal will undergo scheduled maintenance on Saturday from 2:00 AM to 6:00 AM. All services will be temporarily unavailable.',
      type: 'warning',
      from: 'System Admin',
      role: 'Admin',
      date: '2024-01-14',
      time: '3:45 PM',
      isRead: true,
      priority: 'medium'
    },
    {
      id: '3',
      title: 'New Evaluation Guidelines',
      message: 'Updated evaluation criteria have been implemented. Please review the new grading rubric in the faculty handbook.',
      type: 'info',
      from: 'Prof. Michael Chen',
      role: 'Master Admin',
      date: '2024-01-13',
      time: '11:20 AM',
      isRead: false,
      priority: 'medium'
    },
    {
      id: '4',
      title: 'Test Request Rejected',
      message: 'Your test request for Basic Programming was rejected. Reason: Insufficient lab resources. Please contact admin for alternatives.',
      type: 'error',
      from: 'Admin Team',
      role: 'Admin',
      date: '2024-01-12',
      time: '2:15 PM',
      isRead: true,
      priority: 'high'
    }
  ]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="w-5 h-5 text-success" />;
      case 'warning': return <AlertCircle className="w-5 h-5 text-warning" />;
      case 'error': return <AlertCircle className="w-5 h-5 text-destructive" />;
      default: return <Info className="w-5 h-5 text-primary" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success': return 'border-l-success bg-success/5';
      case 'warning': return 'border-l-warning bg-warning/5';
      case 'error': return 'border-l-destructive bg-destructive/5';
      default: return 'border-l-primary bg-primary/5';
    }
  };

  const getPriorityBadge = (priority: string) => {
    const colors = {
      high: 'bg-destructive/10 text-destructive border-destructive/20',
      medium: 'bg-warning/10 text-warning border-warning/20',
      low: 'bg-muted text-muted-foreground border-border'
    };
    
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${colors[priority as keyof typeof colors]}`}>
        {priority.toUpperCase()}
      </span>
    );
  };

  const filteredAnnouncements = announcements.filter(announcement => {
    if (filter === 'unread') return !announcement.isRead;
    if (filter === 'high') return announcement.priority === 'high';
    return true;
  });

  const markAsRead = (id: string) => {
    setAnnouncements(prev => 
      prev.map(announcement => 
        announcement.id === id 
          ? { ...announcement, isRead: true }
          : announcement
      )
    );
    toast({
      title: "Marked as Read",
      description: "Announcement has been marked as read.",
    });
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Bell className="w-8 h-8 text-primary" />
            Announcements
          </h1>
          <p className="text-muted-foreground">Stay updated with important notifications and updates</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary px-3 py-2 rounded-lg text-sm font-medium">
            {announcements.filter(a => !a.isRead).length} Unread
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-xl border border-input p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-6 bg-primary rounded-full"></div>
          <h3 className="text-lg font-semibold text-foreground">Filter Announcements</h3>
        </div>
        
        <div className="flex flex-wrap gap-3">
          {[
            { key: 'all', label: 'All Announcements' },
            { key: 'unread', label: 'Unread Only' },
            { key: 'high', label: 'High Priority' }
          ].map((filterOption) => (
            <button
              key={filterOption.key}
              onClick={() => setFilter(filterOption.key as any)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border-2 ${
                filter === filterOption.key
                  ? 'bg-primary text-primary-foreground border-primary shadow-lg'
                  : 'bg-background text-muted-foreground border-input hover:border-primary/50 hover:text-foreground'
              }`}
            >
              {filterOption.label}
            </button>
          ))}
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {filteredAnnouncements.map((announcement) => (
          <div
            key={announcement.id}
            className={`bg-card rounded-xl border-l-4 border border-input p-6 shadow-sm hover:shadow-md transition-all duration-200 ${getTypeColor(announcement.type)} ${
              !announcement.isRead ? 'ring-2 ring-primary/20' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="flex-shrink-0 mt-1">
                  {getTypeIcon(announcement.type)}
                </div>
                
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                        {announcement.title}
                        {!announcement.isRead && (
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        )}
                      </h3>
                      <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>{announcement.from}</span>
                          <span className="px-2 py-0.5 bg-muted rounded text-xs">
                            {announcement.role}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{announcement.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{announcement.time}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {getPriorityBadge(announcement.priority)}
                    </div>
                  </div>
                  
                  <div className="bg-background/50 rounded-lg p-4 border border-input">
                    <p className="text-foreground leading-relaxed">
                      {announcement.message}
                    </p>
                  </div>
                  
                  {!announcement.isRead && (
                    <div className="flex justify-end">
                      <button
                        onClick={() => markAsRead(announcement.id)}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                      >
                        Mark as Read
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {filteredAnnouncements.length === 0 && (
          <div className="text-center py-12 bg-card rounded-xl border border-input">
            <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No Announcements</h3>
            <p className="text-muted-foreground">
              {filter === 'unread' 
                ? "You're all caught up! No unread announcements."
                : filter === 'high'
                ? "No high priority announcements at the moment."
                : "No announcements to display."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Announcements;
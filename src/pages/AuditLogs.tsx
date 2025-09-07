import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  FileText, 
  Search, 
  User,
  Clock,
  Shield,
  AlertTriangle,
  Ban
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const AuditLogs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState('');
  const [selectedAction, setSelectedAction] = useState('');
  const [selectedModule, setSelectedModule] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [showCriticalActions, setShowCriticalActions] = useState(false);
  const { toast } = useToast();

  // Mock audit log data
  const logs = [
    {
      id: 1,
      timestamp: "2024-01-15 10:30:25",
      user: "John Doe",
      role: "Master Admin",
      action: "Created",
      module: "College Management",
      details: "Added new college 'MIT Engineering'",
      ipAddress: "192.168.1.100",
      status: "Authorised"
    },
    {
      id: 2,
      timestamp: "2024-01-15 09:45:12",
      user: "Jane Smith",
      role: "Admin",
      action: "Updated",
      module: "Exam Management",
      details: "Modified exam settings for Data Structures test",
      ipAddress: "192.168.1.101",
      status: "Authorised"
    },
    {
      id: 3,
      timestamp: "2024-01-15 08:20:45",
      user: "Prof. Kumar",
      role: "Faculty",
      action: "Assigned",
      module: "Test Assignment",
      details: "Assigned aptitude test to Batch 2024-A",
      ipAddress: "192.168.1.102",
      status: "Unauthorised"
    },
    {
      id: 4,
      timestamp: "2024-01-14 16:15:30",
      user: "Admin User",
      role: "Admin",
      action: "Deleted",
      module: "User Management",
      details: "Removed inactive faculty account",
      ipAddress: "192.168.1.103",
      status: "Unauthorised"
    },
    {
      id: 5,
      timestamp: "2024-01-14 14:22:18",
      user: "System",
      role: "System",
      action: "Backup",
      module: "System",
      details: "Automated daily backup completed",
      ipAddress: "127.0.0.1",
      status: "Authorised"
    }
  ];

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.module.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.details.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesUser = !selectedUser || log.role === selectedUser;
    const matchesAction = !selectedAction || log.action === selectedAction;
    const matchesModule = !selectedModule || log.module === selectedModule;
    const matchesDate = !selectedDate || log.timestamp.startsWith(selectedDate);

    return matchesSearch && matchesUser && matchesAction && matchesModule && matchesDate;
  });

  const getActionBadge = (action: string) => {
    const colors = {
      'Created': 'bg-green-100 text-green-800',
      'Updated': 'bg-blue-100 text-blue-800',
      'Deleted': 'bg-red-100 text-red-800',
      'Assigned': 'bg-purple-100 text-purple-800',
      'Backup': 'bg-gray-100 text-gray-800'
    };
    return <Badge className={colors[action] || 'bg-gray-100 text-gray-800'}>{action}</Badge>;
  };

  const getRoleBadge = (role: string) => {
    const colors = {
      'Master Admin': 'bg-red-100 text-red-800',
      'Admin': 'bg-blue-100 text-blue-800',
      'Faculty': 'bg-green-100 text-green-800',
      'System': 'bg-gray-100 text-gray-800'
    };
    return <Badge variant="outline" className={colors[role]}>{role}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      'Authorised': 'bg-green-100 text-green-800',
      'Unauthorised': 'bg-red-100 text-red-800'
    };
    return <Badge className={colors[status]}>{status}</Badge>;
  };

  const unauthorisedActivities = logs.filter(log => log.status === 'Unauthorised');

  const handleDisableIP = (ipAddress: string) => {
    toast({
      title: "IP Address Disabled",
      description: `Access has been blocked for IP: ${ipAddress}`,
      variant: "destructive"
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Shield className="h-8 w-8" />
          Audit Logs
        </h1>
        <div className="flex gap-2">
          <Badge variant="secondary" className="text-sm">
            {filteredLogs.length} Records Found
          </Badge>
          <Button
            onClick={() => setShowCriticalActions(true)}
            variant="outline"
            size="sm"
            className="text-red-600 border-red-200 hover:bg-red-50"
          >
            <AlertTriangle className="h-4 w-4 mr-2" />
            Critical Actions ({unauthorisedActivities.length})
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by user, action, module, or details..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label className="text-sm font-medium mb-1 block">User Role</label>
              <select 
                className="w-full px-3 py-2 border rounded-md"
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
              >
                <option value="">All Users</option>
                <option value="Master Admin">Master Admin</option>
                <option value="Admin">Admin</option>
                <option value="Faculty">Faculty</option>
                <option value="System">System</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-1 block">Action</label>
              <select 
                className="w-full px-3 py-2 border rounded-md"
                value={selectedAction}
                onChange={(e) => setSelectedAction(e.target.value)}
              >
                <option value="">All Actions</option>
                <option value="Created">Created</option>
                <option value="Updated">Updated</option>
                <option value="Deleted">Deleted</option>
                <option value="Assigned">Assigned</option>
                <option value="Backup">Backup</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-1 block">Module</label>
              <select 
                className="w-full px-3 py-2 border rounded-md"
                value={selectedModule}
                onChange={(e) => setSelectedModule(e.target.value)}
              >
                <option value="">All Modules</option>
                <option value="College Management">College Management</option>
                <option value="Exam Management">Exam Management</option>
                <option value="User Management">User Management</option>
                <option value="Test Assignment">Test Assignment</option>
                <option value="System">System</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-1 block">Date</label>
              <Input 
                type="date" 
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
            
            <div className="flex items-end">
              <Button 
                variant="outline" 
                onClick={() => {
                  setSelectedUser('');
                  setSelectedAction('');
                  setSelectedModule('');
                  setSelectedDate('');
                  setSearchTerm('');
                }}
                className="w-full"
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Logs</p>
                <p className="text-2xl font-bold">{logs.length}</p>
              </div>
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today's Actions</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <Clock className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Users</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <User className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Critical Actions</p>
                <p className="text-2xl font-bold">3</p>
              </div>
              <Shield className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Audit Logs Table */}
      <Card>
        <CardHeader>
          <CardTitle>Audit Trail</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Module</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{log.timestamp}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{log.user}</span>
                    </div>
                  </TableCell>
                  <TableCell>{getRoleBadge(log.role)}</TableCell>
                  <TableCell>{getActionBadge(log.action)}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{log.module}</Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{log.details}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">{log.ipAddress}</span>
                  </TableCell>
                  <TableCell>{getStatusBadge(log.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Critical Actions Dialog */}
      {showCriticalActions && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
          <Card className="w-full max-w-4xl max-h-[80vh] overflow-y-auto m-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <AlertTriangle className="h-5 w-5" />
                Critical Actions - Unauthorised Activities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {unauthorisedActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg bg-red-50">
                    <div className="flex-1">
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="font-medium">{activity.user} ({activity.role})</p>
                          <p className="text-sm text-muted-foreground">{activity.timestamp}</p>
                        </div>
                        <div>
                          <p className="text-sm">{activity.action} - {activity.module}</p>
                          <p className="text-sm text-muted-foreground">{activity.details}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">IP: {activity.ipAddress}</p>
                          {getStatusBadge(activity.status)}
                        </div>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleDisableIP(activity.ipAddress)}
                      variant="destructive"
                      size="sm"
                    >
                      <Ban className="h-4 w-4 mr-2" />
                      Disable
                    </Button>
                  </div>
                ))}
              </div>
              <div className="flex justify-end mt-6">
                <Button onClick={() => setShowCriticalActions(false)} variant="outline">
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AuditLogs;
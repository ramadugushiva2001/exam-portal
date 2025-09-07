
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Settings as SettingsIcon, 
  Users, 
  Shield, 
  Database, 
  Palette,
  AlertTriangle,
  LogOut
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('roles');
  const [permissions, setPermissions] = useState({
    masterAdmin: { usermanagement: true, collegemanagement: true, exammanagement: true, reportsanalytics: true },
    ceo: { usermanagement: true, collegemanagement: true, exammanagement: true, reportsanalytics: true },
    manager: { usermanagement: false, collegemanagement: false, exammanagement: false, reportsanalytics: true }
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handlePermissionToggle = (role: string, permission: string) => {
    setPermissions(prev => ({
      ...prev,
      [role]: {
        ...prev[role],
        [permission]: !prev[role][permission]
      }
    }));
    toast({
      title: "Permission Updated",
      description: `${role} ${permission} permission has been updated.`,
    });
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <SettingsIcon className="h-8 w-8" />
        <h1 className="text-3xl font-bold">Settings & Permissions</h1>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="roles" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            User Roles & Permissions
          </TabsTrigger>
          <TabsTrigger value="system" className="flex items-center gap-2">
            <SettingsIcon className="h-4 w-4" />
            System Settings
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Security & Access
          </TabsTrigger>
          <TabsTrigger value="backup" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            Backup & Recovery
          </TabsTrigger>
          <TabsTrigger value="branding" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            Branding & UI
          </TabsTrigger>
        </TabsList>

        <TabsContent value="roles">
          <Card>
            <CardHeader>
              <CardTitle>Role-Based Access Control (RBAC)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse min-w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2 md:p-3 text-sm md:text-base">Feature</th>
                        <th className="text-center p-2 md:p-3 text-sm md:text-base">Master Admin</th>
                        <th className="text-center p-2 md:p-3 text-sm md:text-base">CEO</th>
                        <th className="text-center p-2 md:p-3 text-sm md:text-base">Manager</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        'User Management',
                        'College Management', 
                        'Exam Management',
                        'Reports & Analytics'
                      ].map((feature, index) => (
                        <tr key={feature} className="border-b">
                          <td className="p-2 md:p-3 font-medium text-sm md:text-base">{feature}</td>
                        <td className="text-center p-2 md:p-3">
                          <Button
                            size="sm"
                            onClick={() => handlePermissionToggle('masterAdmin', feature.toLowerCase().replace(' ', ''))}
                            className={`w-20 h-10 font-semibold rounded-lg transition-all duration-200 ${
                              permissions.masterAdmin[feature.toLowerCase().replace(' ', '')] 
                                ? 'bg-success hover:bg-success/90 text-success-foreground shadow-lg border border-success/20' 
                                : 'bg-error hover:bg-error/90 text-error-foreground shadow-lg border border-error/20'
                            }`}
                          >
                            {permissions.masterAdmin[feature.toLowerCase().replace(' ', '')] ? 'Enabled' : 'Disabled'}
                          </Button>
                        </td>
                        <td className="text-center p-2 md:p-3">
                          <Button
                            size="sm"
                            onClick={() => handlePermissionToggle('ceo', feature.toLowerCase().replace(' ', ''))}
                            className={`w-20 h-10 font-semibold rounded-lg transition-all duration-200 ${
                              permissions.ceo[feature.toLowerCase().replace(' ', '')] 
                                ? 'bg-success hover:bg-success/90 text-success-foreground shadow-lg border border-success/20' 
                                : 'bg-error hover:bg-error/90 text-error-foreground shadow-lg border border-error/20'
                            }`}
                          >
                            {permissions.ceo[feature.toLowerCase().replace(' ', '')] ? 'Enabled' : 'Disabled'}
                          </Button>
                        </td>
                        <td className="text-center p-2 md:p-3">
                          <Button
                            size="sm"
                            onClick={() => handlePermissionToggle('manager', feature.toLowerCase().replace(' ', ''))}
                            className={`w-20 h-10 font-semibold rounded-lg transition-all duration-200 ${
                              permissions.manager[feature.toLowerCase().replace(' ', '')] 
                                ? 'bg-success hover:bg-success/90 text-success-foreground shadow-lg border border-success/20' 
                                : 'bg-error hover:bg-error/90 text-error-foreground shadow-lg border border-error/20'
                            }`}
                          >
                            {permissions.manager[feature.toLowerCase().replace(' ', '')] ? 'Enabled' : 'Disabled'}
                          </Button>
                        </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Exam Scheduling Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="manual-scheduling">Enable Manual Scheduling</Label>
                  <Switch id="manual-scheduling" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="ai-questions">AI-based Question Selection</Label>
                  <Switch id="ai-questions" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Course Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="progress-tracking">Enable Course Progress Tracking</Label>
                  <Switch id="progress-tracking" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="ai-suggestions">AI-based Learning Suggestions</Label>
                  <Switch id="ai-suggestions" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="email-alerts">Email Alerts</Label>
                  <Switch id="email-alerts" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="push-notifications">Push Notifications</Label>
                  <Switch id="push-notifications" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="security">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Security Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="2fa">Enable Two-Factor Authentication (2FA)</Label>
                  <Switch id="2fa" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="ip-restriction">Enable IP Restriction</Label>
                  <Switch id="ip-restriction" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity Logs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3">Time</th>
                        <th className="text-left p-3">User</th>
                        <th className="text-left p-3">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="p-3">2024-02-15 10:30</td>
                        <td className="p-3">John Doe</td>
                        <td className="p-3">Added new college</td>
                      </tr>
                      <tr className="border-b">
                        <td className="p-3">2024-02-15 09:45</td>
                        <td className="p-3">Jane Smith</td>
                        <td className="p-3">Modified exam settings</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="backup">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Backup Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="backup-frequency">Auto-Backup Frequency</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full">
                  <Database className="h-4 w-4 mr-2" />
                  Backup Now
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Previous Backups</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3">Date</th>
                        <th className="text-left p-3">Size</th>
                        <th className="text-left p-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="p-3">2024-02-15</td>
                        <td className="p-3">250 MB</td>
                        <td className="p-3">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">Download</Button>
                            <Button size="sm">Restore</Button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="branding">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Logo & Colors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="logo">Upload Company Logo</Label>
                  <Input id="logo" type="file" accept="image/*" />
                </div>
                <div>
                  <Label htmlFor="primary-color">Select Primary Color</Label>
                  <Input id="primary-color" type="color" className="w-20 h-10" />
                </div>
                <div>
                  <Label htmlFor="secondary-color">Select Secondary Color</Label>
                  <Input id="secondary-color" type="color" className="w-20 h-10" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Custom Messages</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="login-message">Login Page Message</Label>
                  <Input id="login-message" defaultValue="Welcome to PlantechX" />
                </div>
                <div>
                  <Label htmlFor="dashboard-message">Dashboard Message</Label>
                  <Input id="dashboard-message" defaultValue="Manage your educational platform" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Language Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="hindi">Hindi</SelectItem>
                    <SelectItem value="telugu">Telugu</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Master Admin Controls - appears on all tabs */}
        <Card className="border-red-200 bg-red-50/50">
          <CardHeader>
            <CardTitle className="text-red-800 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Master Admin Controls
            </CardTitle>
          </CardHeader>
          <CardContent>
              <div className="space-y-2">
                <Button variant="destructive" className="w-full mb-2">
                  Reset Entire Platform
                </Button>
                <Button onClick={handleLogout} variant="outline" className="w-full">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            <p className="text-sm text-red-600">
              ⚠️ Warning: This action will reset all settings and data. It cannot be undone.
            </p>
          </CardContent>
        </Card>
      </Tabs>
    </div>
  );
};

export default Settings;

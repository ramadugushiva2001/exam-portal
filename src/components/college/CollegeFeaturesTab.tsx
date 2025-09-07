
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  BookOpen, 
  Wifi, 
  GraduationCap, 
  Award, 
  Building2, 
  Brain,
  Settings
} from 'lucide-react';

interface CollegeFeaturesTabProps {
  collegeId: number;
  collegeName: string;
}

export const CollegeFeaturesTab: React.FC<CollegeFeaturesTabProps> = ({ collegeId, collegeName }) => {
  const { toast } = useToast();
  const [features, setFeatures] = useState({
    lsrw: true,
    offlineSync: false,
    courseManagement: true,
    certification: true,
    companyTests: true,
    aiTestRequests: false
  });

  const featureList = [
    {
      key: 'lsrw',
      name: 'LSRW Practice Module',
      description: 'Listening, Speaking, Reading, Writing practice modules',
      icon: BookOpen,
      color: 'text-blue-600'
    },
    {
      key: 'offlineSync',
      name: 'Offline Sync Capability',
      description: 'Enable offline access and data synchronization',
      icon: Wifi,
      color: 'text-purple-600'
    },
    {
      key: 'courseManagement',
      name: 'Course Management',
      description: 'Full course creation and management capabilities',
      icon: GraduationCap,
      color: 'text-yellow-600'
    },
    {
      key: 'certification',
      name: 'Certification Module Access',
      description: 'Issue and manage digital certificates',
      icon: Award,
      color: 'text-green-600'
    },
    {
      key: 'companyTests',
      name: 'Company-Specific Test Access',
      description: 'Access to company-specific placement tests',
      icon: Building2,
      color: 'text-blue-500'
    },
    {
      key: 'aiTestRequests',
      name: 'AI Test Requests',
      description: 'Request custom AI-generated tests',
      icon: Brain,
      color: 'text-orange-600'
    }
  ];

  const handleFeatureToggle = (featureKey: string, enabled: boolean) => {
    setFeatures(prev => ({ ...prev, [featureKey]: enabled }));
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Feature Updated",
        description: `${featureList.find(f => f.key === featureKey)?.name} has been ${enabled ? 'enabled' : 'disabled'} for ${collegeName}.`,
      });
    }, 500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <Settings className="h-6 w-6" />
        <h3 className="text-xl font-semibold">Feature Management</h3>
        <Badge variant="outline">{collegeName}</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {featureList.map((feature) => (
          <Card key={feature.key} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <feature.icon className={`h-5 w-5 ${feature.color}`} />
                  <CardTitle className="text-sm">{feature.name}</CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={features[feature.key as keyof typeof features] ? "default" : "secondary"}>
                    {features[feature.key as keyof typeof features] ? "Active" : "Inactive"}
                  </Badge>
                  <Switch
                    checked={features[feature.key as keyof typeof features]}
                    onCheckedChange={(checked) => handleFeatureToggle(feature.key, checked)}
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

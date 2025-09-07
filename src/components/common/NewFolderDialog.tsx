import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface NewFolderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onFolderCreated: (folder: any) => void;
  simplified?: boolean;
  defaultSection?: string;
  defaultSubject?: string;
}

export const NewFolderDialog: React.FC<NewFolderDialogProps> = ({
  open,
  onOpenChange,
  onFolderCreated,
  simplified = false,
  defaultSection = '',
  defaultSubject = ''
}) => {
  const [formData, setFormData] = useState({
    name: '',
    section: defaultSection,
    subject: defaultSubject,
    topic: ''
  });
  const { toast } = useToast();

  // Update form data when defaults change
  React.useEffect(() => {
    setFormData(prev => ({
      ...prev,
      section: defaultSection,
      subject: defaultSubject
    }));
  }, [defaultSection, defaultSubject]);

  const subjects = {
    practice: ['Aptitude', 'Verbal Reasoning', 'Coding', 'Technical'],
    assessment: ['T-Assessments', 'Skill-Based', 'Subject-Specific', 'Communication'],
    mock: ['General Mock Tests', 'Timed Practice', 'Full Length Tests'],
    'company-specific': ['TCS', 'Infosys', 'Wipro', 'Cognizant', 'Other Companies']
  };

  const topics = {
    'Aptitude': ['Number Systems', 'Percentages', 'Profit & Loss', 'Time & Work'],
    'Verbal Reasoning': ['Reading Comprehension', 'Synonyms', 'Antonyms', 'Error Detection'],
    'Coding': ['Data Structures', 'Algorithms', 'Problem Solving', 'Programming Logic'],
    'Technical': ['OOPS', 'DBMS', 'Operating Systems', 'Computer Networks']
  };

  const handleCreate = () => {
    if (!formData.name) {
      toast({
        title: "Missing Information",
        description: "Please enter a folder name.",
        variant: "destructive"
      });
      return;
    }

    if (!simplified && !formData.section) {
      toast({
        title: "Missing Information",
        description: "Please select a section.",
        variant: "destructive"
      });
      return;
    }

    const newFolder = {
      id: Date.now(),
      name: formData.name,
      section: formData.section,
      subject: formData.subject,
      topic: formData.topic,
      type: 'folder',
      createdAt: new Date().toISOString(),
      itemCount: 0
    };

    onFolderCreated(newFolder);
    
    toast({
      title: "Folder Created",
      description: `${formData.name} folder has been created successfully.`,
    });

    // Reset form
    setFormData({
      name: '',
      section: defaultSection,
      subject: defaultSubject,
      topic: ''
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Folder</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Folder Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter folder name"
            />
          </div>

          {!simplified && (
            <div className="space-y-2">
              <Label htmlFor="section">Section *</Label>
              <Select 
                value={formData.section} 
                onValueChange={(value) => setFormData(prev => ({ 
                  ...prev, 
                  section: value, 
                  subject: '', 
                  topic: '' 
                }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select section" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="practice">Practice</SelectItem>
                  <SelectItem value="assessment">Assessment</SelectItem>
                  <SelectItem value="mock">Mock Test</SelectItem>
                  <SelectItem value="company-specific">Company Specific</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {!simplified && formData.section && (
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Select 
                value={formData.subject} 
                onValueChange={(value) => setFormData(prev => ({ 
                  ...prev, 
                  subject: value, 
                  topic: '' 
                }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects[formData.section]?.map((subject) => (
                    <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {!simplified && formData.section === 'practice' && formData.subject && topics[formData.subject] && (
            <div className="space-y-2">
              <Label htmlFor="topic">Topic</Label>
              <Select 
                value={formData.topic} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, topic: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select topic" />
                </SelectTrigger>
                <SelectContent>
                  {topics[formData.subject]?.map((topic) => (
                    <SelectItem key={topic} value={topic}>{topic}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <Button 
              onClick={() => onOpenChange(false)} 
              variant="outline" 
              className="flex-1"
            >
              Cancel
            </Button>
            <Button onClick={handleCreate} className="flex-1">
              Create Folder
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
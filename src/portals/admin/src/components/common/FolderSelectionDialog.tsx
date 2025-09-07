import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Folder, FolderPlus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface FolderSelectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedTests: string[];
  onUpload: (folderPath: string, addToExamManagement: boolean) => void;
}

export const FolderSelectionDialog: React.FC<FolderSelectionDialogProps> = ({
  open,
  onOpenChange,
  selectedTests,
  onUpload
}) => {
  const [selectedFolder, setSelectedFolder] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [newFolderName, setNewFolderName] = useState('');
  const [addToExamManagement, setAddToExamManagement] = useState(false);
  const { toast } = useToast();

  const folders = [
    'Practice',
    'Assessments', 
    'Mock Tests',
    'Company Specific',
    'Newly Created Folder'
  ];

  const subjects = {
    'Practice': ['Aptitude', 'Verbal', 'Reasoning', 'Coding', 'Technical'],
    'Assessments': ['Mathematics', 'Science', 'Computer Science', 'Engineering'],
    'Mock Tests': ['Placement', 'Competitive', 'Certification'],
    'Company Specific': ['TCS', 'Infosys', 'Wipro', 'Accenture', 'Microsoft'],
    'Newly Created Folder': []
  };

  const topics = {
    'Aptitude': ['Number Systems', 'Percentages', 'Profit & Loss', 'Time & Work', 'Speed & Distance'],
    'Verbal': ['Reading Comprehension', 'Synonyms & Antonyms', 'Sentence Correction', 'Para Jumbles'],
    'Reasoning': ['Logical Reasoning', 'Analytical Reasoning', 'Verbal Reasoning', 'Non-Verbal Reasoning'],
    'Coding': ['Data Structures', 'Algorithms', 'Programming Concepts', 'Problem Solving'],
    'Technical': ['Computer Networks', 'Operating Systems', 'Database Management', 'Software Engineering'],
    'Mathematics': ['Algebra', 'Calculus', 'Statistics', 'Geometry'],
    'Science': ['Physics', 'Chemistry', 'Biology'],
    'Computer Science': ['Programming', 'Data Structures', 'Algorithms', 'Computer Architecture'],
    'Engineering': ['Mechanical', 'Electrical', 'Civil', 'Electronics'],
    'Placement': ['Aptitude', 'Technical', 'HR', 'Group Discussion'],
    'Competitive': ['JEE', 'NEET', 'GATE', 'CAT'],
    'Certification': ['Java', 'Python', 'AWS', 'Azure'],
    'TCS': ['Aptitude', 'Technical', 'Coding', 'HR'],
    'Infosys': ['Aptitude', 'Technical', 'Coding'],
    'Wipro': ['Aptitude', 'Technical', 'Coding'],
    'Accenture': ['Aptitude', 'Technical', 'Communication'],
    'Microsoft': ['Technical', 'Coding', 'System Design']
  };

  const handleUpload = () => {
    if (!selectedFolder) {
      toast({
        title: "Folder Required",
        description: "Please select a folder to upload to.",
        variant: "destructive"
      });
      return;
    }

    if (selectedFolder === 'Newly Created Folder' && !newFolderName) {
      toast({
        title: "Folder Name Required",
        description: "Please enter a name for the new folder.",
        variant: "destructive"
      });
      return;
    }

    if (selectedFolder === 'Practice' && (!selectedSubject || !selectedTopic)) {
      toast({
        title: "Subject and Topic Required",
        description: "Please select both subject and topic for Practice folder.",
        variant: "destructive"
      });
      return;
    }

    let folderPath = selectedFolder;
    if (selectedFolder === 'Newly Created Folder') {
      folderPath = newFolderName;
    } else if (selectedFolder === 'Practice') {
      folderPath = `${selectedFolder}/${selectedSubject}/${selectedTopic}`;
    } else if (selectedSubject) {
      folderPath = `${selectedFolder}/${selectedSubject}`;
    }

    onUpload(folderPath, addToExamManagement);
    
    // Reset form
    setSelectedFolder('');
    setSelectedSubject('');
    setSelectedTopic('');
    setNewFolderName('');
    setAddToExamManagement(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Select Upload Destination</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-sm font-medium">{selectedTests.length} test(s) selected for upload</p>
          </div>

          <div className="space-y-2">
            <Label>Select Folder *</Label>
            <Select value={selectedFolder} onValueChange={(value) => {
              setSelectedFolder(value);
              setSelectedSubject('');
              setSelectedTopic('');
            }}>
              <SelectTrigger>
                <Folder className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Choose a folder..." />
              </SelectTrigger>
              <SelectContent>
                {folders.map((folder) => (
                  <SelectItem key={folder} value={folder}>
                    {folder}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedFolder === 'Newly Created Folder' && (
            <div className="space-y-2">
              <Label>New Folder Name *</Label>
              <Input
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="Enter folder name"
              />
            </div>
          )}

          {selectedFolder && selectedFolder !== 'Newly Created Folder' && subjects[selectedFolder]?.length > 0 && (
            <div className="space-y-2">
              <Label>Select Subject {selectedFolder === 'Practice' ? '*' : ''}</Label>
              <Select value={selectedSubject} onValueChange={(value) => {
                setSelectedSubject(value);
                setSelectedTopic('');
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a subject..." />
                </SelectTrigger>
                <SelectContent>
                  {subjects[selectedFolder].map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {selectedFolder === 'Practice' && selectedSubject && topics[selectedSubject]?.length > 0 && (
            <div className="space-y-2">
              <Label>Select Topic *</Label>
              <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a topic..." />
                </SelectTrigger>
                <SelectContent>
                  {topics[selectedSubject].map((topic) => (
                    <SelectItem key={topic} value={topic}>
                      {topic}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="flex items-center space-x-2 p-3 border rounded-lg">
            <Checkbox 
              id="add-to-exam" 
              checked={addToExamManagement}
              onCheckedChange={(checked) => setAddToExamManagement(checked as boolean)}
            />
            <Label htmlFor="add-to-exam" className="text-sm">
              Add Exams to Exam Management according to the selected options
            </Label>
          </div>

          <div className="flex gap-2 pt-2">
            <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleUpload} className="flex-1">
              Upload Tests
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
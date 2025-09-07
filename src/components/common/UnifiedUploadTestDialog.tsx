import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { 
  Upload, 
  FileText, 
  Clock, 
  Brain, 
  Target, 
  Building2, 
  GraduationCap,
  ArrowLeft
} from 'lucide-react';

interface UnifiedUploadTestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  fileName: string;
  currentCategory?: string; // To pre-select category based on current context
}

export const UnifiedUploadTestDialog: React.FC<UnifiedUploadTestDialogProps> = ({
  open,
  onOpenChange,
  fileName,
  currentCategory
}) => {
  const [selectedCategory, setSelectedCategory] = useState(currentCategory || '');
  const [selectedSubfolder, setSelectedSubfolder] = useState('');
  const { toast } = useToast();

  // Mock test details
  const testDetails = {
    name: fileName.replace(/\.[^/.]+$/, ""),
    type: fileName.split('.').pop()?.toUpperCase() || 'PDF',
    questions: 45,
    timeLimit: 60,
    difficulty: 'Medium',
    subject: 'Aptitude',
    lastModified: '2024-01-15',
    size: '2.5 MB'
  };

  const categories = [
    { 
      id: 'practice', 
      name: 'Practice Exams', 
      icon: Target,
      subfolders: ['Arithmetic', 'Reasoning', 'Verbal', 'Technical', 'Coding']
    },
    { 
      id: 'assessment', 
      name: 'Assessment Tests', 
      icon: GraduationCap,
      subfolders: ['T-Assessments', 'Skill-Based', 'Subject-Specific']
    },
    { 
      id: 'mock', 
      name: 'Mock Tests', 
      icon: Brain,
      subfolders: ['General Mock Tests', 'Timed Practice', 'Full Length Tests']
    },
    { 
      id: 'company-specific', 
      name: 'Company-Specific', 
      icon: Building2,
      subfolders: ['TCS', 'Infosys', 'Wipro', 'Cognizant', 'Other Companies']
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'Hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const handleUpload = () => {
    if (!selectedCategory) {
      toast({
        title: "Category Required",
        description: "Please select a category to upload the test to.",
        variant: "destructive"
      });
      return;
    }

    const category = categories.find(c => c.id === selectedCategory);
    const subfolder = selectedSubfolder || 'Default';

    toast({
      title: "Test Uploaded Successfully",
      description: `${testDetails.name} has been uploaded to ${category?.name}${selectedSubfolder ? ` > ${selectedSubfolder}` : ''} and is now available in Exam Management.`,
    });

    // Reset form and close dialog
    setSelectedCategory('');
    setSelectedSubfolder('');
    onOpenChange(false);
  };

  const handleCancel = () => {
    // Reset form and close dialog
    setSelectedCategory('');
    setSelectedSubfolder('');
    onOpenChange(false);
  };

  const selectedCategoryData = categories.find(c => c.id === selectedCategory);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5 text-primary" />
            Upload Test to Exam Management
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          {/* Test Details Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Test Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-lg">{testDetails.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {testDetails.type} • {testDetails.size} • Modified {testDetails.lastModified}
                  </p>
                </div>
                <div className="flex justify-end">
                  <Badge className={getDifficultyColor(testDetails.difficulty)}>
                    {testDetails.difficulty}
                  </Badge>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  {testDetails.questions} Questions
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  {testDetails.timeLimit} mins
                </div>
                <div className="flex items-center gap-2">
                  <Brain className="h-4 w-4 text-muted-foreground" />
                  {testDetails.subject}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Category Selection */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Select Category *
              </label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose exam category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      <div className="flex items-center gap-2">
                        <category.icon className="h-4 w-4" />
                        {category.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Subfolder Selection */}
            {selectedCategoryData && (
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Select Folder (Optional)
                </label>
                <Select value={selectedSubfolder} onValueChange={setSelectedSubfolder}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose specific folder or leave for default" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedCategoryData.subfolders.map((subfolder) => (
                      <SelectItem key={subfolder} value={subfolder}>
                        {subfolder}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {/* Preview of Upload Location */}
          {selectedCategory && (
            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-sm">
                  <Upload className="h-4 w-4 text-primary" />
                  <span className="font-medium">Upload Destination:</span>
                  <span>
                    Exam Management → {selectedCategoryData?.name}
                    {selectedSubfolder && ` → ${selectedSubfolder}`}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-4 pt-4 border-t">
            <Button 
              onClick={handleCancel}
              variant="outline"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleUpload}
              disabled={!selectedCategory}
              className="flex items-center gap-2"
            >
              <Upload className="h-4 w-4" />
              Upload to Exam Management
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

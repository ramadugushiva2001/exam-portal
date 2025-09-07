import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, FileText, FolderOpen } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useDatabase } from '@/hooks/useDatabase';

interface ManualUploadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onTestUploaded?: (test: any) => void;
}

export const ManualUploadDialog: React.FC<ManualUploadDialogProps> = ({
  open,
  onOpenChange,
  onTestUploaded
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [totalQuestions, setTotalQuestions] = useState('');
  const [duration, setDuration] = useState('');
  const { toast } = useToast();
  const { createTest, loading } = useDatabase();

  const categories = {
    practice: {
      label: 'Practice',
      subcategories: ['Arithmetic Reasoning', 'Verbal', 'Technical Coding']
    },
    assessment: {
      label: 'Assessment Tests',
      subcategories: []
    },
    mock: {
      label: 'Mock Tests',
      subcategories: []
    },
    'company-specific': {
      label: 'Company Specific',
      subcategories: []
    }
  };

  const handleFileSelect = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.docx,.doc,.xlsx,.xls';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        setSelectedFile(file);
      }
    };
    input.click();
  };

  const handleUpload = async () => {
    if (!selectedFile || !category || !totalQuestions || !duration) {
      toast({
        title: "Missing Information",
        description: "Please fill all required fields and select a file",
        variant: "destructive"
      });
      return;
    }

    // Create test data
    const testData = {
      title: selectedFile.name.replace(/\.[^/.]+$/, ""), // Remove file extension
      file_name: selectedFile.name,
      file_size: selectedFile.size,
      exam_type: category,
      total_questions: parseInt(totalQuestions),
      duration_minutes: parseInt(duration),
      difficulty_level: 'medium', // Default difficulty
      file_url: `/uploads/${selectedFile.name}`, // Mock file URL
      description: subcategory ? `${categories[category].label} - ${subcategory}` : categories[category].label
    };

    const { data, error } = await createTest(testData);

    if (!error && data) {
      toast({
        title: "Test Uploaded Successfully",
        description: `${selectedFile.name} has been uploaded to ${categories[category].label}`,
      });

      onTestUploaded?.(data[0]);
      onOpenChange(false);
      resetForm();
    }
  };

  const resetForm = () => {
    setSelectedFile(null);
    setCategory('');
    setSubcategory('');
    setTotalQuestions('');
    setDuration('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Manual Test Upload</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* File Selection */}
          <div className="space-y-4">
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              {selectedFile ? (
                <div className="space-y-2">
                  <FileText className="h-12 w-12 mx-auto text-green-600" />
                  <p className="font-medium">{selectedFile.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                  <Button onClick={handleFileSelect} variant="outline" size="sm">
                    Choose Different File
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <FolderOpen className="h-12 w-12 mx-auto text-muted-foreground" />
                  <p className="font-medium">Select File from Computer</p>
                  <p className="text-sm text-muted-foreground">
                    Supported formats: PDF, DOCX, Excel files
                  </p>
                  <Button onClick={handleFileSelect}>
                    <Upload className="h-4 w-4 mr-2" />
                    Browse Files
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Category Selection */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={category} onValueChange={(value) => {
                setCategory(value);
                setSubcategory(''); // Reset subcategory when category changes
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category..." />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(categories).map(([key, cat]) => (
                    <SelectItem key={key} value={key}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Subcategory for Practice */}
            {category === 'practice' && (
              <div className="space-y-2">
                <Label htmlFor="subcategory">Subcategory *</Label>
                <Select value={subcategory} onValueChange={setSubcategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select subcategory..." />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.practice.subcategories.map((sub) => (
                      <SelectItem key={sub} value={sub}>
                        {sub}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {/* Test Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="questions">Total Number of Questions *</Label>
              <Input
                id="questions"
                type="number"
                value={totalQuestions}
                onChange={(e) => setTotalQuestions(e.target.value)}
                placeholder="e.g., 50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (minutes) *</Label>
              <Input
                id="duration"
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g., 60"
              />
            </div>
          </div>

          {/* Preview */}
          {selectedFile && category && (
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm font-medium mb-2">Upload Summary:</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• File: {selectedFile.name}</li>
                <li>• Category: {categories[category].label}</li>
                {subcategory && <li>• Subcategory: {subcategory}</li>}
                <li>• Questions: {totalQuestions}</li>
                <li>• Duration: {duration} minutes</li>
              </ul>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4">
            <Button 
              onClick={() => onOpenChange(false)} 
              variant="outline" 
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleUpload}
              className="flex-1"
              disabled={!selectedFile || !category || !totalQuestions || !duration || loading}
            >
              {loading ? 'Uploading...' : 'Upload Test'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Brain, Clock, Target, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useDatabase } from '@/hooks/useDatabase';

interface AITestsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AITestsDialog: React.FC<AITestsDialogProps> = ({
  open,
  onOpenChange
}) => {
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const [selectedFolder, setSelectedFolder] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [addToExamManagement, setAddToExamManagement] = useState(false);
  const [aiTests, setAiTests] = useState([]);
  const { toast } = useToast();
  const { fetchAITestRequests } = useDatabase();

  useEffect(() => {
    const loadAITests = async () => {
      const { data } = await fetchAITestRequests();
      if (data) {
        // Filter only approved AI tests
        const approvedTests = data.filter(test => test.status === 'approved' || test.status === 'Approved');
        setAiTests(approvedTests);
      }
    };

    if (open) {
      loadAITests();
    }
  }, [open, fetchAITestRequests]);

  const folders = {
    practice: {
      label: 'Practice',
      subjects: {
        aptitude: { label: 'Aptitude', topics: ['Arithmetic', 'Algebra', 'Geometry'] },
        verbal: { label: 'Verbal', topics: ['Grammar', 'Vocabulary', 'Reading Comprehension'] },
        reasoning: { label: 'Reasoning', topics: ['Logical Reasoning', 'Analytical Reasoning', 'Verbal Reasoning'] },
        coding: { label: 'Coding', topics: ['Data Structures', 'Algorithms', 'Programming'] },
        technical: { label: 'Technical', topics: ['Computer Science', 'Software Engineering', 'Database'] }
      }
    },
    assessments: {
      label: 'Assessments',
      subjects: {}
    },
    mock: {
      label: 'Mock Tests',
      subjects: {}
    },
    'company-specific': {
      label: 'Company Specific',
      subjects: {}
    }
  };

  const handleTestSelection = (testId: string, checked: boolean) => {
    if (checked) {
      setSelectedTests(prev => [...prev, testId]);
    } else {
      setSelectedTests(prev => prev.filter(id => id !== testId));
    }
  };

  const handleUpload = () => {
    if (selectedTests.length === 0) {
      toast({
        title: "No Tests Selected",
        description: "Please select at least one test to upload",
        variant: "destructive"
      });
      return;
    }

    if (!selectedFolder) {
      toast({
        title: "No Folder Selected",
        description: "Please select a folder to upload the tests",
        variant: "destructive"
      });
      return;
    }

    // If practice folder is selected, validate subject and topic
    if (selectedFolder === 'practice' && (!selectedSubject || !selectedTopic)) {
      toast({
        title: "Missing Selection",
        description: "Please select both subject and topic for practice folder",
        variant: "destructive"
      });
      return;
    }

    const folderPath = selectedFolder === 'practice' 
      ? `${folders[selectedFolder].label}/${folders[selectedFolder].subjects[selectedSubject]?.label}/${selectedTopic}`
      : folders[selectedFolder].label;

    toast({
      title: "Tests Uploaded Successfully",
      description: `${selectedTests.length} test(s) uploaded to ${folderPath}${addToExamManagement ? ' and added to Exam Management' : ''}`,
    });

    onOpenChange(false);
    resetForm();
  };

  const resetForm = () => {
    setSelectedTests([]);
    setSelectedFolder('');
    setSelectedSubject('');
    setSelectedTopic('');
    setAddToExamManagement(false);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            AI Generated Tests
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* AI Tests Selection */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Select Tests to Upload</h3>
            
            {aiTests.length === 0 ? (
              <Card>
                <CardContent className="p-6 text-center">
                  <Brain className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No AI generated tests available</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {aiTests.map((test) => (
                  <Card key={test.id} className="overflow-hidden">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                          <Checkbox
                            checked={selectedTests.includes(test.id)}
                            onCheckedChange={(checked) => handleTestSelection(test.id, checked === true)}
                            className="mt-1"
                          />
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{test.title}</h4>
                            <div className="flex gap-2">
                              <Badge variant="outline" className="flex items-center gap-1">
                                <Target className="h-3 w-3" />
                                {test.question_count || 50} questions
                              </Badge>
                              <Badge className={getDifficultyColor(test.difficulty_level)}>
                                {test.difficulty_level || 'Medium'}
                              </Badge>
                            </div>
                          </div>
                          
                          <p className="text-sm text-muted-foreground">{test.description}</p>
                          
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Generated: {new Date(test.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Folder Selection */}
          {selectedTests.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Upload Destination</h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Select Folder</Label>
                  <Select value={selectedFolder} onValueChange={(value) => {
                    setSelectedFolder(value);
                    setSelectedSubject('');
                    setSelectedTopic('');
                  }}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose folder..." />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(folders).map(([key, folder]) => (
                        <SelectItem key={key} value={key}>
                          {folder.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Practice folder additional selections */}
                {selectedFolder === 'practice' && (
                  <>
                    <div className="space-y-2">
                      <Label>Select Subject</Label>
                      <Select value={selectedSubject} onValueChange={(value) => {
                        setSelectedSubject(value);
                        setSelectedTopic('');
                      }}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose subject..." />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(folders.practice.subjects).map(([key, subject]) => (
                            <SelectItem key={key} value={key}>
                              {subject.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {selectedSubject && (
                      <div className="space-y-2">
                        <Label>Select Topic</Label>
                        <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose topic..." />
                          </SelectTrigger>
                          <SelectContent>
                            {folders.practice.subjects[selectedSubject]?.topics.map((topic) => (
                              <SelectItem key={topic} value={topic}>
                                {topic}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </>
                )}

                {/* Add to Exam Management checkbox */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="add-to-exam"
                    checked={addToExamManagement}
                    onCheckedChange={(checked) => setAddToExamManagement(checked === true)}
                  />
                  <Label htmlFor="add-to-exam" className="text-sm font-medium">
                    Add Exams to Exam Management according to the selected options
                  </Label>
                </div>
              </div>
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
              disabled={selectedTests.length === 0 || !selectedFolder}
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload Tests
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
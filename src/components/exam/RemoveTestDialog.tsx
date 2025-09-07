import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Building2, GraduationCap, Users, AlertTriangle } from 'lucide-react';

interface RemoveTestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  testName: string;
  testId?: string;
}

export const RemoveTestDialog: React.FC<RemoveTestDialogProps> = ({
  open,
  onOpenChange,
  testName,
  testId
}) => {
  const [selectedCollege, setSelectedCollege] = useState('');
  const [removeFromExamManagement, setRemoveFromExamManagement] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const { toast } = useToast();

  // Mock data for colleges where test is assigned
  const assignedColleges = [
    { id: 'all', name: 'All Colleges', students: 1245, faculties: 89 },
    { id: 'mit', name: 'MIT College', students: 450, faculties: 32 },
    { id: 'iisc', name: 'IISc Bangalore', students: 380, faculties: 28 },
    { id: 'nit', name: 'NIT Trichy', students: 415, faculties: 29 }
  ];

  const handleRemoveFromCollege = () => {
    if (!selectedCollege) {
      toast({
        title: "College Selection Required",
        description: "Please select a college to remove the test from.",
        variant: "destructive"
      });
      return;
    }

    const collegeName = assignedColleges.find(c => c.id === selectedCollege)?.name;
    
    toast({
      title: "Test Removed from College",
      description: `${testName} has been removed from ${collegeName}. Changes reflected in all portals and reports.`,
    });

    // Reset selections
    setSelectedCollege('');
  };

  const handleRemoveFromExamManagement = () => {
    setShowConfirmation(true);
  };

  const confirmRemoval = () => {
    toast({
      title: "Test Removed from Exam Management",
      description: `${testName} has been permanently removed from Exam Management and all portals. Test with changes saved to File Manager.`,
    });
    
    setShowConfirmation(false);
    onOpenChange(false);
    setSelectedCollege('');
    setRemoveFromExamManagement(false);
  };

  const cancelRemoval = () => {
    setShowConfirmation(false);
  };

  const handleSaveChanges = () => {
    toast({
      title: "Changes Saved",
      description: `All edits to ${testName} have been saved and reflected in File Manager.`,
    });
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              Remove Test: {testName}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* College Selection Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">Remove from College Assignment</h3>
              </div>
              
              <div className="space-y-3">
                <Select value={selectedCollege} onValueChange={setSelectedCollege}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select college to remove test from" />
                  </SelectTrigger>
                  <SelectContent>
                    {assignedColleges.map((college) => (
                      <SelectItem key={college.id} value={college.id}>
                        <div className="flex items-center justify-between w-full">
                          <span className="font-medium">{college.name}</span>
                          <div className="flex gap-2 ml-4">
                            <Badge variant="outline" className="text-xs">
                              <Users className="h-3 w-3 mr-1" />
                              {college.students}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              <GraduationCap className="h-3 w-3 mr-1" />
                              {college.faculties}
                            </Badge>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedCollege && (
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      This test will be removed from all portals (College Admin, Faculty, Student) for the selected college and excluded from reports immediately.
                    </AlertDescription>
                  </Alert>
                )}
              </div>

              <Button 
                onClick={handleRemoveFromCollege}
                variant="outline" 
                className="w-full"
                disabled={!selectedCollege}
              >
                Remove from College
              </Button>
            </div>

            {/* Remove from Exam Management Checkbox */}
            <div className="space-y-4 pt-4 border-t">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="removeFromExamManagement" 
                  checked={removeFromExamManagement}
                  onCheckedChange={(checked) => setRemoveFromExamManagement(checked as boolean)}
                />
                <label 
                  htmlFor="removeFromExamManagement" 
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Remove from Exam Management
                </label>
              </div>
              
              {removeFromExamManagement && (
                <Alert className="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950">
                  <AlertTriangle className="h-4 w-4 text-orange-500" />
                  <AlertDescription className="text-orange-700 dark:text-orange-300">
                    This will permanently delete the test from Exam Management and save any changes to File Manager.
                  </AlertDescription>
                </Alert>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between pt-4 border-t">
              <Button 
                onClick={handleSaveChanges}
                variant="outline"
              >
                Save Changes
              </Button>
              
              <div className="flex gap-2">
                <Button 
                  onClick={() => onOpenChange(false)}
                  variant="outline"
                >
                  Cancel
                </Button>
                
                <Button 
                  onClick={handleRemoveFromExamManagement}
                  variant="destructive"
                  disabled={!removeFromExamManagement}
                >
                  Remove
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Permanent Removal</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to permanently remove "{testName}" from Exam Management? 
              This action will:
              <br />
              • Delete the test from all exam categories
              • Remove it from all college portals
              • Exclude it from all reports and analytics
              • Save the updated test with any changes to File Manager
              <br />
              <strong>This action cannot be undone.</strong>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={cancelRemoval}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmRemoval}
              className="bg-red-600 hover:bg-red-700"
            >
              Remove Permanently
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
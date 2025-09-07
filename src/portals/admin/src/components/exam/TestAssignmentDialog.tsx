
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';

interface TestAssignmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  testName: string;
}

export const TestAssignmentDialog: React.FC<TestAssignmentDialogProps> = ({ 
  open, 
  onOpenChange, 
  testName 
}) => {
  const { toast } = useToast();
  const [assignment, setAssignment] = useState({
    college: '',
    batch: '',
    branch: '',
    year: '',
    section: ''
  });

  const colleges = ['MIT College of Engineering', 'Delhi Technical University', 'Chennai Institute of Technology'];
  const batches = ['2024', '2025', '2026'];
  const branches = ['CSE', 'EEE', 'IT', 'ECE'];
  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
  const sections = ['A', 'B', 'C'];

  const handleAssign = () => {
    console.log('Assigning test:', { testName, ...assignment });
    toast({
      title: "Test Assigned",
      description: `${testName} has been assigned successfully.`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Test: {testName}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>College</Label>
            <Select value={assignment.college} onValueChange={(value) => 
              setAssignment(prev => ({ ...prev, college: value }))
            }>
              <SelectTrigger>
                <SelectValue placeholder="Select college" />
              </SelectTrigger>
              <SelectContent>
                {colleges.map(college => (
                  <SelectItem key={college} value={college}>{college}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Batch</Label>
            <Select value={assignment.batch} onValueChange={(value) => 
              setAssignment(prev => ({ ...prev, batch: value }))
            }>
              <SelectTrigger>
                <SelectValue placeholder="Select batch" />
              </SelectTrigger>
              <SelectContent>
                {batches.map(batch => (
                  <SelectItem key={batch} value={batch}>{batch}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Branch</Label>
            <Select value={assignment.branch} onValueChange={(value) => 
              setAssignment(prev => ({ ...prev, branch: value }))
            }>
              <SelectTrigger>
                <SelectValue placeholder="Select branch" />
              </SelectTrigger>
              <SelectContent>
                {branches.map(branch => (
                  <SelectItem key={branch} value={branch}>{branch}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Year</Label>
            <Select value={assignment.year} onValueChange={(value) => 
              setAssignment(prev => ({ ...prev, year: value }))
            }>
              <SelectTrigger>
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                {years.map(year => (
                  <SelectItem key={year} value={year}>{year}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Section</Label>
            <Select value={assignment.section} onValueChange={(value) => 
              setAssignment(prev => ({ ...prev, section: value }))
            }>
              <SelectTrigger>
                <SelectValue placeholder="Select section" />
              </SelectTrigger>
              <SelectContent>
                {sections.map(section => (
                  <SelectItem key={section} value={section}>{section}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleAssign}>
              Assign Test
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

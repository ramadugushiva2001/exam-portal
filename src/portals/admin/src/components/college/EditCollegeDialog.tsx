import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface EditCollegeDialogProps {
  college: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCollegeUpdated: () => void;
}

export const EditCollegeDialog: React.FC<EditCollegeDialogProps> = ({ 
  college, 
  open, 
  onOpenChange, 
  onCollegeUpdated 
}) => {
  const [formData, setFormData] = useState({
    name: college?.name || '',
    code: college?.code || '',
    city: college?.city || '',
    state: college?.state || ''
  });

  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Demo Mode",
      description: "Edit functionality disabled - no backend connected",
    });
    onCollegeUpdated();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Edit College - {college?.name}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="college-name">College Name</Label>
            <Input
              id="college-name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter college name"
            />
          </div>
          
          <div>
            <Label htmlFor="college-code">College Code</Label>
            <Input
              id="college-code"
              value={formData.code}
              onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value }))}
              placeholder="Enter college code"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button onClick={() => onOpenChange(false)} variant="outline" className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex-1">
              Save Changes (Demo)
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
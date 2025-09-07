import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface DeleteCollegeDialogProps {
  onCollegeDeleted?: () => void;
}

export const DeleteCollegeDialog: React.FC<DeleteCollegeDialogProps> = ({ onCollegeDeleted }) => {
  const { toast } = useToast();

  const handleDelete = () => {
    toast({
      title: "Demo Mode",
      description: "Delete functionality disabled - no backend connected",
    });
    onCollegeDeleted?.();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">
          <Trash2 className="h-4 w-4 mr-2" />
          Delete College
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete College</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-muted-foreground">
            This is demo mode. No colleges can actually be deleted since there's no backend connection.
          </p>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleDelete} variant="destructive" className="flex-1">
              Delete (Demo)
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
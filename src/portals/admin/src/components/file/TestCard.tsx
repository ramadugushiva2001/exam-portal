import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Eye, Edit, Trash2, Clock, FileText, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useDatabase } from '@/hooks/useDatabase';

interface TestCardProps {
  test: {
    id: string;
    title: string;
    description?: string;
    exam_type: 'practice' | 'assessment' | 'mock' | 'company_specific';
    total_questions: number;
    duration_minutes: number;
    difficulty_level: 'easy' | 'medium' | 'hard';
    created_at: string;
  };
  onTestDeleted?: () => void;
  onView?: (test: any) => void;
  onEdit?: (test: any) => void;
}

export const TestCard: React.FC<TestCardProps> = ({ test, onTestDeleted, onView, onEdit }) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const { toast } = useToast();
  const { deleteTest, loading } = useDatabase();

  const handleDeleteClick = () => {
    setShowDeleteDialog(true);
  };

  const handleConfirmDelete = async () => {
    try {
      const { error } = await deleteTest(test.id);
      if (!error) {
        setShowDeleteDialog(false);
        onTestDeleted?.();
        toast({
          title: "Success",
          description: "Test deleted successfully",
        });
      }
    } catch (error) {
      console.error('Error deleting test:', error);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getExamTypeColor = (examType: string) => {
    switch (examType) {
      case 'practice': return 'bg-blue-100 text-blue-800';
      case 'assessment': return 'bg-green-100 text-green-800';
      case 'mock': return 'bg-purple-100 text-purple-800';
      case 'company_specific': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <>
      <Card className="hover:shadow-md transition-all">
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">{test.title}</h3>
                {test.description && (
                  <p className="text-sm text-muted-foreground">{test.description}</p>
                )}
              </div>
              <div className="flex gap-1">
                <Badge variant="outline" className={getExamTypeColor(test.exam_type)}>
                  {test.exam_type.replace('_', ' ')}
                </Badge>
                <Badge variant="outline" className={getDifficultyColor(test.difficulty_level)}>
                  {test.difficulty_level}
                </Badge>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <FileText className="h-4 w-4" />
                {test.total_questions} questions
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {test.duration_minutes} min
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onView?.(test)}
                className="flex-1"
              >
                <Eye className="h-4 w-4 mr-2" />
                View
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit?.(test)}
                className="flex-1"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleDeleteClick}
                className="flex-1"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-sm font-medium text-destructive">
                Warning: This test will be permanently removed from all folders and the database.
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Test: "{test.title}" will be deleted permanently. This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-4">
              <Button 
                onClick={() => setShowDeleteDialog(false)} 
                variant="outline" 
                className="flex-1"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleConfirmDelete}
                variant="destructive" 
                className="flex-1"
                disabled={loading}
              >
                {loading ? 'Deleting...' : 'Confirm'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
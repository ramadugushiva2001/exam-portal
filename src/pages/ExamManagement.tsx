
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  BookOpen, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Clock,
  Users,
  BarChart3,
  Upload,
  Brain,
  Target,
  GraduationCap,
  Building2
} from 'lucide-react';
import { PracticeExams } from '@/components/exam/PracticeExams';
import { AssessmentTests } from '@/components/exam/AssessmentTests';
import { CompanySpecificExams } from '@/components/exam/CompanySpecificExams';
import { MockTests } from '@/components/exam/MockTests';
import { CreateExamDialog } from '@/components/exam/CreateExamDialog';
import { EditExamDialog } from '@/components/exam/EditExamDialog';
import BulkUploadDialog from '@/components/common/BulkUploadDialog';

const ExamManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExam, setSelectedExam] = useState(null);
  const [editingExam, setEditingExam] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const handleEditExam = (exam: any) => {
    setEditingExam(exam);
    setEditDialogOpen(true);
  };

  const handleExamUpdated = () => {
    console.log('Exam updated');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <BookOpen className="h-8 w-8" />
          Exam Management
        </h1>
        <div className="flex gap-2">
          <CreateExamDialog />
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search exams by name, subject, or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Tabs */}
      <Tabs defaultValue="practice" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="practice" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            Practice Exams
          </TabsTrigger>
          <TabsTrigger value="assessment" className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            Assessment Tests
          </TabsTrigger>
          <TabsTrigger value="mock" className="flex items-center gap-2">
            <Brain className="h-4 w-4" />
            Mock Tests
          </TabsTrigger>
          <TabsTrigger value="company" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            Company-Specific
          </TabsTrigger>
        </TabsList>

        <TabsContent value="practice">
          <PracticeExams searchTerm={searchTerm} />
        </TabsContent>

        <TabsContent value="assessment">
          <AssessmentTests searchTerm={searchTerm} />
        </TabsContent>

        <TabsContent value="mock">
          <MockTests searchTerm={searchTerm} />
        </TabsContent>

        <TabsContent value="company">
          <CompanySpecificExams searchTerm={searchTerm} />
        </TabsContent>
      </Tabs>

      {/* Edit Exam Dialog */}
        <EditExamDialog
          exam={editingExam}
          open={editDialogOpen}
          onOpenChange={setEditDialogOpen}
          onExamUpdated={handleExamUpdated}
        />
    </div>
  );
};

export default ExamManagement;

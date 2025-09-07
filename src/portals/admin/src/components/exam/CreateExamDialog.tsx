import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Brain, Upload, FileText, Clock, Target, FolderOpen } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { ManualUploadDialog } from './ManualUploadDialog';

interface CreateExamDialogProps {
  onExamCreated?: (exam: any) => void;
}

export const CreateExamDialog: React.FC<CreateExamDialogProps> = ({ onExamCreated }) => {
  const [selectedType, setSelectedType] = useState<'ai' | 'manual' | null>(null);
  const [formData, setFormData] = useState({
    content: '',
    type: '',
    subject: '',
    questions: '',
    difficulty: '',
    duration: '',
    fileFormat: '',
    uploadedFile: null
  });
  const [open, setOpen] = useState(false);
  const [manualUploadOpen, setManualUploadOpen] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const generateExamCode = (type: string) => {
    const prefix = {
      'practice': 'PCT',
      'assessment': 'AST',
      'mock': 'MKT',
      'company-specific': 'CMP'
    };
    
    const examPrefix = prefix[type] || 'EXM';
    const randomNumber = Math.floor(1000 + Math.random() * 9000);
    return `${examPrefix}-${randomNumber}`;
  };

  const handleAIGeneration = () => {
    if (!formData.content || !formData.type || !formData.subject || !formData.questions || !formData.difficulty || !formData.duration) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const examCode = generateExamCode(formData.type);
    const newExam = {
      id: Date.now(),
      examCode,
      title: `AI Generated ${formData.subject} Test`,
      content: formData.content,
      type: formData.type,
      subject: formData.subject,
      questions: parseInt(formData.questions),
      difficulty: formData.difficulty,
      duration: parseInt(formData.duration),
      createdAt: new Date().toISOString(),
      createdBy: 'AI Generator',
      status: 'Generated'
    };

    toast({
      title: "Exam Generated Successfully",
      description: `AI test created with ${formData.questions} questions`,
    });

    onExamCreated?.(newExam);
    setOpen(false);
    resetForm();
  };

  const handleManualUpload = () => {
    setSelectedType('manual');
  };

  const resetForm = () => {
    setSelectedType(null);
    setFormData({
      content: '',
      type: '',
      subject: '',
      questions: '',
      difficulty: '',
      duration: '',
      fileFormat: '',
      uploadedFile: null
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create New Exam
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Create New Exam</DialogTitle>
        </DialogHeader>
        
        {!selectedType ? (
          <div className="grid grid-cols-2 gap-6">
            <Card 
              className="p-6 cursor-pointer hover:shadow-md transition-all hover:border-primary" 
              onClick={() => setSelectedType('ai')}
            >
              <div className="text-center space-y-4">
                <Brain className="h-12 w-12 mx-auto text-primary" />
                <div>
                  <h3 className="text-xl font-semibold">AI Generated</h3>
                  <p className="text-muted-foreground">Create exam using AI with custom parameters</p>
                </div>
                <div className="text-sm text-left space-y-2">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-green-500" />
                    <span>Custom content & difficulty</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-green-500" />
                    <span>Instant generation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-green-500" />
                    <span>Auto-formatted questions</span>
                  </div>
                </div>
              </div>
            </Card>
            
            <Card 
              className="p-6 cursor-pointer hover:shadow-md transition-all hover:border-primary" 
              onClick={() => setSelectedType('manual')}
            >
              <div className="text-center space-y-4">
                <Upload className="h-12 w-12 mx-auto text-primary" />
                <div>
                  <h3 className="text-xl font-semibold">Manual Upload</h3>
                  <p className="text-muted-foreground">Upload question bank from your desktop</p>
                </div>
                <div className="text-sm text-left space-y-2">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-blue-500" />
                    <span>PDF, DOCX, Excel files</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Upload className="h-4 w-4 text-blue-500" />
                    <span>Bulk question import</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-blue-500" />
                    <span>File manager integration</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        ) : selectedType === 'ai' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="content">Content Description *</Label>
                <Textarea
                  id="content"
                  placeholder="Describe the exam content and topics to cover..."
                  value={formData.content}
                  onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                  rows={3}
                />
                <div className="flex gap-2 items-center">
                  <Label htmlFor="fileFormat" className="text-sm">Format:</Label>
                  <Select value={formData.fileFormat} onValueChange={(value) => setFormData(prev => ({ ...prev, fileFormat: value }))}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="doc">DOC</SelectItem>
                      <SelectItem value="docx">DOCX</SelectItem>
                      <SelectItem value="pptx">PPTX</SelectItem>
                      <SelectItem value="txt">TXT</SelectItem>
                      <SelectItem value="xlsx">XLSX</SelectItem>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="jpg">JPG</SelectItem>
                      <SelectItem value="png">PNG</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    type="file"
                    className="flex-1"
                    accept=".pdf,.doc,.docx,.pptx,.txt,.xlsx,.csv,.jpg,.png"
                    onChange={(e) => setFormData(prev => ({ ...prev, uploadedFile: e.target.files?.[0] || null }))}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Test Type *</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select test type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="practice">Practice</SelectItem>
                    <SelectItem value="assessment">Assessment</SelectItem>
                    <SelectItem value="company-specific">Company-Specific</SelectItem>
                    <SelectItem value="mock">Mock Test</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject *</Label>
                <Select value={formData.subject} onValueChange={(value) => setFormData(prev => ({ ...prev, subject: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="arithmetic">Arithmetic</SelectItem>
                    <SelectItem value="reasoning">Reasoning</SelectItem>
                    <SelectItem value="verbal">Verbal</SelectItem>
                    <SelectItem value="technical">Technical</SelectItem>
                    <SelectItem value="coding">Coding</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="questions">Number of Questions *</Label>
                <Input
                  id="questions"
                  type="number"
                  placeholder="e.g., 50"
                  value={formData.questions}
                  onChange={(e) => setFormData(prev => ({ ...prev, questions: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="difficulty">Difficulty Level *</Label>
                <Select value={formData.difficulty} onValueChange={(value) => setFormData(prev => ({ ...prev, difficulty: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Test Duration (minutes) *</Label>
                <Input
                  id="duration"
                  type="number"
                  placeholder="e.g., 60"
                  value={formData.duration}
                  onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                />
              </div>
            </div>

            <div className="flex gap-4">
              <Button onClick={() => setSelectedType(null)} variant="outline">
                Back
              </Button>
              <Button onClick={handleAIGeneration} className="flex-1">
                <Brain className="h-4 w-4 mr-2" />
                Generate AI Exam
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-6">
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8">
              <FolderOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">Manual Upload</h3>
              <p className="text-muted-foreground mb-4">
                Upload test files directly from your computer
              </p>
              <p className="text-sm text-muted-foreground">
                Select category, upload file, and set test parameters
              </p>
            </div>
            
            <div className="flex gap-4">
              <Button onClick={() => setSelectedType(null)} variant="outline">
                Back
              </Button>
              <Button onClick={() => {
                setManualUploadOpen(true);
                setOpen(false);
              }} className="flex-1">
                <FolderOpen className="h-4 w-4 mr-2" />
                Open File Explorer
              </Button>
            </div>
          </div>
        )}
        
        {/* Manual Upload Dialog */}
        <ManualUploadDialog
          open={manualUploadOpen}
          onOpenChange={setManualUploadOpen}
          onTestUploaded={onExamCreated}
        />
      </DialogContent>
    </Dialog>
  );
};
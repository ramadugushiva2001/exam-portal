import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AITestsDialog } from '@/components/file/AITestsDialog';
import { FolderSelectionDialog } from '@/components/common/FolderSelectionDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Upload, Filter, Search, X, Plus, FileText, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Test {
  id: string;
  name: string;
  type: 'practice' | 'assessments' | 'company-specific';
  subject?: string;
  company?: string;
  questions: number;
  difficulty: string;
  code: string;
}

const BulkUploadDialog = () => {
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const [filterType, setFilterType] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [folderDialogOpen, setFolderDialogOpen] = useState(false);
  const { toast } = useToast();

  // Mock test data
  const tests: Test[] = [
    { id: '1', name: 'Arithmetic Basics', type: 'practice', subject: 'Arithmetic', questions: 25, difficulty: 'Easy', code: 'ARTH001' },
    { id: '2', name: 'Reasoning Skills', type: 'practice', subject: 'Reasoning', questions: 30, difficulty: 'Medium', code: 'REAS001' },
    { id: '3', name: 'Java Programming', type: 'assessments', subject: 'Technical', questions: 40, difficulty: 'Hard', code: 'JAVA001' },
    { id: '4', name: 'TCS Mock Test', type: 'company-specific', company: 'TCS', questions: 60, difficulty: 'Medium', code: 'TCS001' },
    { id: '5', name: 'Infosys Placement', type: 'company-specific', company: 'Infosys', questions: 50, difficulty: 'Hard', code: 'INF001' },
    { id: '6', name: 'SQL Database', type: 'assessments', subject: 'Technical', questions: 35, difficulty: 'Medium', code: 'SQL001' },
  ];

  const filteredTests = tests.filter(test => {
    const matchesFilter = filterType === 'all' || test.type === filterType;
    const matchesSearch = 
      test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (test.subject && test.subject.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (test.company && test.company.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const toggleTestSelection = (testId: string) => {
    setSelectedTests(prev => 
      prev.includes(testId) 
        ? prev.filter(id => id !== testId)
        : [...prev, testId]
    );
  };

  const selectAllVisible = () => {
    const visibleTestIds = filteredTests.map(test => test.id);
    setSelectedTests(visibleTestIds);
  };

  const clearSelection = () => {
    setSelectedTests([]);
  };

  const handleBulkUpload = () => {
    if (selectedTests.length === 0 && uploadedFiles.length === 0) {
      toast({
        title: "No tests selected",
        description: "Please select tests or upload files to proceed.",
        variant: "destructive",
      });
      return;
    }

    setFolderDialogOpen(true);
  };

  const handleFolderUpload = (folderPath: string, addToExamManagement: boolean) => {
    toast({
      title: "Upload Complete",
      description: `${selectedTests.length} tests uploaded to ${folderPath}${addToExamManagement ? ' and added to Exam Management' : ''}.`,
    });

    // Reset and close
    setSelectedTests([]);
    setUploadedFiles([]);
    setIsOpen(false);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'practice': return 'bg-blue-100 text-blue-800';
      case 'assessments': return 'bg-green-100 text-green-800';
      case 'company-specific': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Upload className="h-4 w-4 mr-2" />
          Bulk Upload
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Bulk Upload Tests</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* File Upload Section */}
          <Card>
            <CardContent className="p-4">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  <h3 className="font-semibold">Upload New Test Files</h3>
                </div>
                
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Drop files here or click to browse
                  </p>
                  <p className="text-xs text-muted-foreground mb-4">
                    Supported formats: PDF, CSV, DOCX, JPG
                  </p>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.csv,.docx,.doc,.jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <Button asChild variant="outline">
                    <label htmlFor="file-upload" className="cursor-pointer">
                      Browse Files
                    </label>
                  </Button>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-medium">Uploaded Files ({uploadedFiles.length})</h4>
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4" />
                          <span className="text-sm">{file.name}</span>
                          <Badge variant="outline">{(file.size / 1024).toFixed(1)} KB</Badge>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeFile(index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* AI Generated Tests Section */}
          <Card>
            <CardContent className="p-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Select AI Generated Tests</h3>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={selectAllVisible}>
                      Select All Visible
                    </Button>
                    <Button size="sm" variant="outline" onClick={clearSelection}>
                      Clear Selection
                    </Button>
                    <Button size="sm" variant="outline">
                      View AI Tests
                    </Button>
                  </div>
                </div>

                {/* Filters and Search */}
                <div className="flex gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search by name, code, or subject..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-48">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="practice">Practice</SelectItem>
                      <SelectItem value="assessments">Assessments</SelectItem>
                      <SelectItem value="company-specific">Company-Specific</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Tests List */}
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {filteredTests.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <AlertCircle className="h-8 w-8 mx-auto mb-2" />
                      No tests found matching your criteria
                    </div>
                  ) : (
                    filteredTests.map((test) => (
                      <div
                        key={test.id}
                        className={`flex items-center gap-3 p-3 border rounded-lg transition-colors ${
                          selectedTests.includes(test.id) ? 'bg-primary/5 border-primary' : 'hover:bg-muted/50'
                        }`}
                      >
                        <Checkbox
                          checked={selectedTests.includes(test.id)}
                          onCheckedChange={() => toggleTestSelection(test.id)}
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">{test.name}</span>
                            <Badge variant="outline" className="text-xs">
                              {test.code}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Badge className={getTypeColor(test.type)}>
                              {test.type.replace('-', ' ')}
                            </Badge>
                            {test.subject && (
                              <span>{test.subject}</span>
                            )}
                            {test.company && (
                              <span>{test.company}</span>
                            )}
                            <span>•</span>
                            <span>{test.questions} questions</span>
                            <Badge className={getDifficultyColor(test.difficulty)}>
                              {test.difficulty}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {selectedTests.length > 0 && (
                  <div className="flex items-center gap-2 p-2 bg-primary/10 rounded">
                    <span className="text-sm font-medium">
                      {selectedTests.length} test(s) selected
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleBulkUpload}>
              <Upload className="h-4 w-4 mr-2" />
              Upload Selected ({selectedTests.length + uploadedFiles.length})
            </Button>
          </div>
        </div>

        <FolderSelectionDialog
          open={folderDialogOpen}
          onOpenChange={setFolderDialogOpen}
          selectedTests={selectedTests}
          onUpload={handleFolderUpload}
        />
      </DialogContent>
    </Dialog>
  );
};

export default BulkUploadDialog;

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Folder, 
  FileText, 
  Target, 
  Brain, 
  Code, 
  BookOpen,
  Upload,
  Trash2,
  Plus
} from 'lucide-react';
import { UnifiedUploadTestDialog } from '@/components/common/UnifiedUploadTestDialog';
import { NewFolderDialog } from '@/components/common/NewFolderDialog';

const FolderNavigator = () => {
  const { folderType } = useParams();
  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [uploadTestDialog, setUploadTestDialog] = useState({ open: false, fileName: '' });
  const [newFolderDialog, setNewFolderDialog] = useState(false);
  const [customFolders, setCustomFolders] = useState<{[key: string]: string[]}>({});

  // Subject folders for each exam type
  const subjects = [
    { name: 'Aptitude', icon: Target, color: 'bg-blue-100 text-blue-800' },
    { name: 'Verbal', icon: BookOpen, color: 'bg-green-100 text-green-800' },
    { name: 'Coding', icon: Code, color: 'bg-purple-100 text-purple-800' },
    { name: 'Technical', icon: Brain, color: 'bg-orange-100 text-orange-800' }
  ];

  // Mock topics for each subject (only for Practice)
  const topics = {
    'Aptitude': ['Number Series', 'Percentages', 'Profit & Loss', 'Time & Work', 'Probability'],
    'Verbal': ['Reading Comprehension', 'Synonyms & Antonyms', 'Sentence Completion', 'Grammar'],
    'Coding': ['Arrays & Strings', 'Dynamic Programming', 'Graphs & Trees', 'Recursion'],
    'Technical': ['Database Management', 'Operating Systems', 'Computer Networks', 'Data Structures']
  };

  // Mock test files with detailed information
  const detailedTestFiles = [
    { 
      id: 1, 
      name: 'Advanced Number Series Test', 
      testType: 'Practice', 
      testCode: 'NST-001', 
      format: 'MCQ', 
      subject: 'Aptitude', 
      questions: 50, 
      difficulty: 'Medium', 
      duration: '60 minutes', 
      uploadDate: '2024-01-15' 
    },
    { 
      id: 2, 
      name: 'Percentages Mastery Test', 
      testType: 'Practice', 
      testCode: 'PCT-002', 
      format: 'MCQ', 
      subject: 'Aptitude', 
      questions: 30, 
      difficulty: 'Hard', 
      duration: '45 minutes', 
      uploadDate: '2024-01-14' 
    },
    { 
      id: 3, 
      name: 'Profit & Loss Assessment', 
      testType: 'Assessment', 
      testCode: 'PLA-003', 
      format: 'Mixed', 
      subject: 'Aptitude', 
      questions: 40, 
      difficulty: 'Easy', 
      duration: '55 minutes', 
      uploadDate: '2024-01-13' 
    },
    { 
      id: 4, 
      name: 'Data Structures Mock', 
      testType: 'Mock', 
      testCode: 'DSM-004', 
      format: 'Coding', 
      subject: 'Technical', 
      questions: 25, 
      difficulty: 'Hard', 
      duration: '90 minutes', 
      uploadDate: '2024-01-12' 
    }
  ];

  const getFolderTitle = (type: string) => {
    const titles = {
      'practice': 'Practice Exams',
      'assessment': 'Assessment Tests', 
      'mock': 'Mock Tests',
      'company-specific': 'Company-Specific Tests'
    };
    return titles[type] || 'Exam Files';
  };

  const handleBackNavigation = () => {
    if (selectedTopic) {
      setSelectedTopic(null);
    } else if (selectedSubject) {
      setSelectedSubject(null);
    } else {
      navigate(-1);
    }
  };

  const handleSubjectClick = (subjectName: string) => {
    if (folderType === 'practice' && (subjectName === 'Aptitude' || subjectName === 'Verbal' || subjectName === 'Coding' || subjectName === 'Technical')) {
      setSelectedSubject(subjectName);
    } else if (folderType === 'assessment') {
      setSelectedSubject(subjectName);
    }
  };

  const handleTopicClick = (topicName: string) => {
    setSelectedTopic(topicName);
  };

  const handleDeleteTest = (testId: number) => {
    // Implement test deletion logic here
    console.log('Deleting test with ID:', testId);
  };

  const handleFolderCreated = (folder: any) => {
    if (folder.subject && folder.name) {
      const key = `${folder.section}-${folder.subject}`;
      setCustomFolders(prev => ({
        ...prev,
        [key]: [...(prev[key] || []), folder.name]
      }));
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderTestsDirectly = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button onClick={handleBackNavigation} variant="outline" size="sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h1 className="text-3xl font-bold">
          {getFolderTitle(folderType)} - Uploaded Tests
        </h1>
      </div>

      <div className="space-y-4">
        {detailedTestFiles
          .filter(test => folderType === 'mock' ? test.testType === 'Mock' : folderType === 'company-specific')
          .map((test) => (
          <Card key={test.id} className="hover:shadow-md transition-all">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="h-8 w-8 text-primary" />
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold">{test.name}</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                      <div>
                        <span className="font-medium">Test Code:</span> {test.testCode}
                      </div>
                      <div>
                        <span className="font-medium">Format:</span> {test.format}
                      </div>
                      <div>
                        <span className="font-medium">Subject:</span> {test.subject}
                      </div>
                      <div>
                        <span className="font-medium">Questions:</span> {test.questions}
                      </div>
                      <div>
                        <span className="font-medium">Duration:</span> {test.duration}
                      </div>
                      <div>
                        <span className="font-medium">Uploaded:</span> {test.uploadDate}
                      </div>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <Badge variant="secondary">{test.testType}</Badge>
                      <Badge className={getDifficultyColor(test.difficulty)}>{test.difficulty}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderSubjectView = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button onClick={handleBackNavigation} variant="outline" size="sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h1 className="text-3xl font-bold">
          {getFolderTitle(folderType)} - Subjects
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {subjects.map((subject) => (
          <Card 
            key={subject.name}
            className="cursor-pointer hover:shadow-md transition-all hover:border-primary"
            onClick={() => handleSubjectClick(subject.name)}
          >
            <CardContent className="p-6 text-center space-y-4">
              <div className="flex justify-center">
                <div className={`p-4 rounded-full ${subject.color}`}>
                  <subject.icon className="h-8 w-8" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold">{subject.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {Math.floor(Math.random() * 20) + 5} tests available
                </p>
              </div>
              <Badge variant="outline" className={subject.color}>
                <Folder className="h-3 w-3 mr-1" />
                Subject Folder
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderTopicFolders = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button onClick={handleBackNavigation} variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Subjects
          </Button>
          <h1 className="text-3xl font-bold">
            {selectedSubject} - Topic Folders
          </h1>
        </div>
        <Button onClick={() => setNewFolderDialog(true)} variant="outline" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Create New Folder
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Default topic folders */}
        {topics[selectedSubject]?.map((topic) => (
          <Card 
            key={topic} 
            className="cursor-pointer hover:shadow-md transition-all hover:border-primary"
            onClick={() => handleTopicClick(topic)}
          >
            <CardContent className="p-4 text-center space-y-3">
              <div className="flex justify-center">
                <Folder className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">{topic}</h3>
                <p className="text-sm text-muted-foreground">
                  {detailedTestFiles.filter(test => test.subject === selectedSubject).length} tests
                </p>
              </div>
              <Badge variant="outline">Topic Folder</Badge>
            </CardContent>
          </Card>
        ))}

        {/* Custom folders created by user */}
        {customFolders[`${folderType}-${selectedSubject}`]?.map((folderName) => (
          <Card 
            key={folderName} 
            className="cursor-pointer hover:shadow-md transition-all hover:border-primary"
            onClick={() => handleTopicClick(folderName)}
          >
            <CardContent className="p-4 text-center space-y-3">
              <div className="flex justify-center">
                <Folder className="h-12 w-12 text-blue-500" />
              </div>
              <div>
                <h3 className="font-semibold">{folderName}</h3>
                <p className="text-sm text-muted-foreground">Custom folder</p>
              </div>
              <Badge variant="outline" className="bg-blue-50 text-blue-700">Custom</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderTestList = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button onClick={handleBackNavigation} variant="outline" size="sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Topics
        </Button>
        <h1 className="text-3xl font-bold">
          {selectedTopic} - Tests
        </h1>
      </div>

      <div className="space-y-4">
        {detailedTestFiles
          .filter(test => test.subject === selectedSubject)
          .map((test) => (
          <Card key={test.id} className="hover:shadow-md transition-all">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="h-8 w-8 text-primary" />
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold">{test.name}</h3>
                    <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                      <div>
                        <span className="font-medium">Test Type:</span> {test.testType}
                      </div>
                      <div>
                        <span className="font-medium">Test Code:</span> {test.testCode}
                      </div>
                      <div>
                        <span className="font-medium">Format:</span> {test.format}
                      </div>
                      <div>
                        <span className="font-medium">Subject:</span> {test.subject}
                      </div>
                      <div>
                        <span className="font-medium">Questions:</span> {test.questions}
                      </div>
                      <div>
                        <span className="font-medium">Difficulty:</span> {test.difficulty}
                      </div>
                      <div>
                        <span className="font-medium">Duration:</span> {test.duration}
                      </div>
                      <div>
                        <span className="font-medium">Upload Date:</span> {test.uploadDate}
                      </div>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <Badge variant="secondary">{test.testType}</Badge>
                      <Badge className={getDifficultyColor(test.difficulty)}>{test.difficulty}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="destructive" 
                    onClick={() => handleDeleteTest(test.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {detailedTestFiles.filter(test => test.subject === selectedSubject).length === 0 && (
          <Card className="text-center p-8">
            <CardContent className="space-y-4">
              <FileText className="h-16 w-16 mx-auto text-muted-foreground" />
              <div>
                <h3 className="text-lg font-semibold">No tests found</h3>
                <p className="text-muted-foreground">No tests have been uploaded or generated for this topic yet.</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );

  // For mock tests and company-specific, show tests directly without subject folders
  if (folderType === 'mock' || folderType === 'company-specific') {
    return renderTestsDirectly();
  }

  // For assessments, show only uploaded tests without subject folders
  if (folderType === 'assessment') {
    return renderTestsDirectly();
  }

  // Show test list when a topic is selected
  if (selectedTopic && folderType === 'practice') {
    return (
      <>
        {renderTestList()}
        <NewFolderDialog
          open={newFolderDialog}
          onOpenChange={setNewFolderDialog}
          onFolderCreated={handleFolderCreated}
          simplified={true}
          defaultSection={folderType}
          defaultSubject={selectedSubject}
        />
      </>
    );
  }

  // Show topic folders when a subject is selected in practice mode
  if (selectedSubject && folderType === 'practice') {
    return (
      <>
        {renderTopicFolders()}
        <NewFolderDialog
          open={newFolderDialog}
          onOpenChange={setNewFolderDialog}
          onFolderCreated={handleFolderCreated}
          simplified={true}
          defaultSection={folderType}
          defaultSubject={selectedSubject}
        />
      </>
    );
  }

  return (
    <>
      {renderSubjectView()}
      
      {/* Upload Test Dialog */}
      <UnifiedUploadTestDialog
        open={uploadTestDialog.open}
        onOpenChange={(open) => setUploadTestDialog(prev => ({ ...prev, open }))}
        fileName={uploadTestDialog.fileName}
        currentCategory={folderType}
      />
      
      {/* New Folder Dialog */}
      <NewFolderDialog
        open={newFolderDialog}
        onOpenChange={setNewFolderDialog}
        onFolderCreated={handleFolderCreated}
        simplified={true}
        defaultSection={folderType}
        defaultSubject=""
      />
    </>
  );
};

export default FolderNavigator;
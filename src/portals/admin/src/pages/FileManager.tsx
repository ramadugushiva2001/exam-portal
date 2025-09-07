import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Upload, 
  Search, 
  Plus, 
  Eye,
  Trash2,
  Folder,
  File,
  FileText,
  FileImage,
  FileVideo,
  FileArchive,
  HardDrive,
  Target,
  Brain,
  Building2
} from 'lucide-react';
import { NewFolderDialog } from '@/components/common/NewFolderDialog';
import { UploadTestDialog } from '@/components/common/UploadTestDialog';
import BulkUploadDialog from '@/components/common/BulkUploadDialog';
import { TestCard } from '@/components/file/TestCard';
import { useDatabase } from '@/hooks/useDatabase';

const FileManager = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [newFolderOpen, setNewFolderOpen] = useState(false);
  const [customFolders, setCustomFolders] = useState([]);
  const [uploadTestDialog, setUploadTestDialog] = useState({ open: false, fileName: '' });
  const [tests, setTests] = useState([]);
  const [stats, setStats] = useState({
    totalStorage: '0 GB',
    totalFiles: 0,
    totalFolders: 4,
    recentUploads: 0
  });
  const navigate = useNavigate();
  const { fetchTests, loading } = useDatabase();

  useEffect(() => {
    loadTests();
  }, []);

  const loadTests = async () => {
    const { data } = await fetchTests();
    if (data) {
      setTests(data);
      updateStats(data);
    }
  };

  const updateStats = (testsData: any[]) => {
    const totalSize = testsData.reduce((acc, test) => acc + (test.file_size || 0), 0);
    const sizeInGB = (totalSize / (1024 * 1024 * 1024)).toFixed(2);
    
    setStats({
      totalStorage: `${sizeInGB} GB`,
      totalFiles: testsData.length,
      totalFolders: 4 + customFolders.length,
      recentUploads: testsData.filter(test => {
        const testDate = new Date(test.created_at);
        const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        return testDate > dayAgo;
      }).length
    });
  };

  const handleFolderCreated = (folder: any) => {
    const newFolder = {
      id: folder.id,
      name: folder.name,
      type: 'folder',
      icon: folder.section === 'practice' ? Target : 
            folder.section === 'assessment' ? FileText :
            folder.section === 'mock' ? Brain : Building2,
      items: 0,
      size: '0 MB',
      color: folder.section === 'practice' ? 'bg-blue-100 text-blue-800' :
             folder.section === 'assessment' ? 'bg-green-100 text-green-800' :
             folder.section === 'mock' ? 'bg-purple-100 text-purple-800' :
             'bg-orange-100 text-orange-800',
      route: folder.section,
      subject: folder.subject,
      topic: folder.topic,
      createdAt: folder.createdAt
    };
    setCustomFolders(prev => [...prev, newFolder]);
    updateStats(tests);
  };

  const handleTestDeleted = () => {
    loadTests();
  };
  
  // Predefined folder structure
  const baseFolders = [
    { 
      id: 1, 
      name: 'Practice', 
      type: 'folder', 
      icon: Target,
      items: 45, 
      size: '2.3 GB',
      color: 'bg-blue-100 text-blue-800',
      route: 'practice'
    },
    { 
      id: 2, 
      name: 'Assessments', 
      type: 'folder', 
      icon: FileText,
      items: 32, 
      size: '1.8 GB',
      color: 'bg-green-100 text-green-800',
      route: 'assessment',
      subfolders: [
        { 
          id: 21, 
          name: 'T-Assessments', 
          type: 'folder', 
          icon: FileText,
          items: 15, 
          size: '900 MB',
          color: 'bg-green-100 text-green-800',
          route: 'assessment/t-assessments'
        }
      ]
    },
    { 
      id: 3, 
      name: 'Mock Tests', 
      type: 'folder', 
      icon: Brain,
      items: 28, 
      size: '1.5 GB',
      color: 'bg-purple-100 text-purple-800',
      route: 'mock'
    },
    { 
      id: 4, 
      name: 'Company-Specific', 
      type: 'folder', 
      icon: Building2,
      items: 15, 
      size: '890 MB',
      color: 'bg-orange-100 text-orange-800',
      route: 'company-specific'
    }
  ];

  // Combine base folders with custom folders
  const folders = [...baseFolders, ...customFolders];

  const [files, setFiles] = useState([]);

  const handleFolderClick = (folder: any) => {
    navigate(`/folder/${folder.route}`);
  };

  const getFileIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'pdf': return <FileText className="h-5 w-5 text-red-500" />;
      case 'docx': 
      case 'doc': return <FileText className="h-5 w-5 text-blue-500" />;
      case 'xlsx':
      case 'csv': return <FileText className="h-5 w-5 text-green-500" />;
      case 'zip':
      case 'rar': return <FileArchive className="h-5 w-5 text-purple-500" />;
      case 'jpg':
      case 'png':
      case 'jpeg': return <FileImage className="h-5 w-5 text-orange-500" />;
      case 'mp4':
      case 'avi': return <FileVideo className="h-5 w-5 text-pink-500" />;
      default: return <File className="h-5 w-5 text-gray-500" />;
    }
  };

  const filteredFolders = folders.filter(folder =>
    folder.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredFiles = files.filter(file =>
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUploadTest = (fileName: string) => {
    setUploadTestDialog({ open: true, fileName });
  };

  const handleDeleteFile = (fileId: number) => {
    setFiles(prev => prev.filter(file => file.id !== fileId));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <HardDrive className="h-8 w-8" />
          File Manager
        </h1>
        <div className="flex gap-2">
          <Button onClick={() => setNewFolderOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create New Folder
          </Button>
          <BulkUploadDialog />
        </div>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search files and folders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Storage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Storage</p>
                <p className="text-2xl font-bold">{stats.totalStorage}</p>
              </div>
              <HardDrive className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Files</p>
                <p className="text-2xl font-bold">{stats.totalFiles}</p>
              </div>
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Folders</p>
                <p className="text-2xl font-bold">{stats.totalFolders}</p>
              </div>
              <Folder className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Recent Upload</p>
                <p className="text-2xl font-bold">{stats.recentUploads}</p>
              </div>
              <Upload className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Folders Section */}
      <Card>
        <CardHeader>
          <CardTitle>Folders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredFolders.map((folder) => (
              <Card 
                key={folder.id} 
                className="cursor-pointer hover:shadow-md transition-all hover:border-primary"
                onClick={() => handleFolderClick(folder)}
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="flex justify-center">
                    <div className={`p-4 rounded-full ${folder.color}`}>
                      <folder.icon className="h-8 w-8" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{folder.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {folder.items} files • {folder.size}
                    </p>
                  </div>
                  <Badge variant="outline" className={folder.color}>
                    <Folder className="h-3 w-3 mr-1" />
                    Folder
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tests Section */}
      {tests.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>All Tests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tests.filter(test =>
                test.title.toLowerCase().includes(searchTerm.toLowerCase())
              ).map((test) => (
                <TestCard
                  key={test.id}
                  test={test}
                  onTestDeleted={handleTestDeleted}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* New Folder Dialog */}
      <NewFolderDialog 
        open={newFolderOpen} 
        onOpenChange={setNewFolderOpen}
        onFolderCreated={handleFolderCreated}
        simplified={true}
      />

      {/* Upload Test Dialog */}
      <UploadTestDialog
        open={uploadTestDialog.open}
        onOpenChange={(open) => setUploadTestDialog(prev => ({ ...prev, open }))}
        fileName={uploadTestDialog.fileName}
      />
    </div>
  );
};

export default FileManager;

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  Brain, 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  Eye,
  Clock,
  Building2,
  Download,
  FileText,
  File,
  FileImage,
  FileSpreadsheet,
  Trash2,
  Bell
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useDatabase } from '@/hooks/useDatabase';

const AITestRequests = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [approvalRemarks, setApprovalRemarks] = useState('');
  const [requests, setRequests] = useState([
    {
      id: 1,
      college: "MIT College of Engineering",
      topic: "Data Structures and Algorithms",
      requestedBy: "Dr. Rajesh Kumar",
      questionsCount: 50,
      difficulty: "Medium",
      status: "Pending",
      requestDate: "2024-01-15",
      deadline: "2024-01-25",
      description: "Need comprehensive test covering trees, graphs, and dynamic programming",
      uploadedFile: {
        name: "DSA_Syllabus.pdf",
        type: "pdf",
        size: "2.4 MB",
        url: "/files/dsa-syllabus.pdf"
      }
    },
    {
      id: 2,
      college: "Delhi Technical University",
      topic: "Machine Learning Fundamentals",
      requestedBy: "Prof. Priya Sharma",
      questionsCount: 30,
      difficulty: "Advanced",
      status: "Approved",
      requestDate: "2024-01-12",
      deadline: "2024-01-22",
      description: "Focus on supervised learning algorithms and neural networks",
      uploadedFile: {
        name: "ML_Course_Outline.docx",
        type: "docx",
        size: "1.8 MB",
        url: "/files/ml-outline.docx"
      }
    },
    {
      id: 3,
      college: "Chennai Institute of Technology",
      topic: "Database Management Systems",
      requestedBy: "Dr. Venkat Subramanian",
      questionsCount: 40,
      difficulty: "Intermediate",
      status: "Rejected",
      requestDate: "2024-01-10",
      deadline: "2024-01-20",
      description: "SQL queries, normalization, and transaction management",
      uploadedFile: {
        name: "Database_Topics.xlsx",
        type: "xlsx",
        size: "956 KB",
        url: "/files/database-topics.xlsx"
      }
    },
    {
      id: 4,
      college: "Bangalore University",
      topic: "Computer Networks",
      requestedBy: "Prof. Ananya Reddy",
      questionsCount: 35,
      difficulty: "Medium",
      status: "Pending",
      requestDate: "2024-01-14",
      deadline: "2024-01-24",
      description: "OSI model, TCP/IP, routing protocols, and network security",
      uploadedFile: {
        name: "Network_Requirements.pdf",
        type: "pdf",
        size: "3.2 MB",
        url: "/files/network-requirements.pdf"
      }
    }
  ]);

  const { toast } = useToast();
  const { fetchAITestRequests } = useDatabase();

  const filteredRequests = requests.filter(request =>
    request.college.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.requestedBy.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Pending':
        return <Badge variant="secondary"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
      case 'Approved':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="h-3 w-3 mr-1" />Approved</Badge>;
      case 'Rejected':
        return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" />Rejected</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const handleApproval = (requestId: number, action: 'approve' | 'reject') => {
    setRequests(prevRequests => 
      prevRequests.map(request => 
        request.id === requestId 
          ? { ...request, status: action === 'approve' ? 'Approved' : 'Rejected' }
          : request
      )
    );

    // Send notification to admin when approved
    if (action === 'approve') {
      toast({
        title: "Notification Sent",
        description: "Admin has been notified about the approval",
        variant: "default"
      });
    }

    toast({
      title: action === 'approve' ? "Request Approved" : "Request Rejected",
      description: `Test request has been ${action === 'approve' ? 'approved and will be generated' : 'rejected'}.${approvalRemarks ? ` Remarks: ${approvalRemarks}` : ''}`,
    });

    setSelectedRequest(null);
    setApprovalRemarks('');
  };

  const handleDelete = (requestId: number) => {
    setRequests(prevRequests => prevRequests.filter(request => request.id !== requestId));
    
    toast({
      title: "Request Deleted",
      description: "Test request has been permanently deleted from the database.",
    });
  };

  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case 'pdf': return <FileText className="h-4 w-4 text-red-500" />;
      case 'docx': case 'doc': return <File className="h-4 w-4 text-blue-500" />;
      case 'xlsx': case 'xls': return <FileSpreadsheet className="h-4 w-4 text-green-500" />;
      case 'jpg': case 'jpeg': case 'png': case 'gif': return <FileImage className="h-4 w-4 text-purple-500" />;
      default: return <File className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const handleFileDownload = (file: any) => {
    // In a real app, this would download the file
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "File Downloaded",
      description: `${file.name} has been downloaded successfully.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Brain className="h-8 w-8" />
          AI Custom Test Requests
        </h1>
        <div className="flex gap-2">
          <Badge variant="secondary" className="text-sm">
            {filteredRequests.filter(r => r.status === 'Pending').length} Pending
          </Badge>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by college, topic, or requester..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Requests Table */}
      <Card>
        <CardHeader>
          <CardTitle>Test Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>College</TableHead>
                <TableHead>Topic</TableHead>
                <TableHead>Requested By</TableHead>
                <TableHead>Questions</TableHead>
                <TableHead>Difficulty</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Request Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{request.college}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{request.topic}</div>
                  </TableCell>
                  <TableCell>{request.requestedBy}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{request.questionsCount}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{request.difficulty}</Badge>
                  </TableCell>
                  <TableCell>{getStatusBadge(request.status)}</TableCell>
                  <TableCell>{new Date(request.requestDate).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setSelectedRequest(request)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Test Request Details</DialogTitle>
                          </DialogHeader>
                          {selectedRequest && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium">College</label>
                                  <p className="text-sm text-muted-foreground">{selectedRequest.college}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Topic</label>
                                  <p className="text-sm text-muted-foreground">{selectedRequest.topic}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Requested By</label>
                                  <p className="text-sm text-muted-foreground">{selectedRequest.requestedBy}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Questions Count</label>
                                  <p className="text-sm text-muted-foreground">{selectedRequest.questionsCount}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Difficulty</label>
                                  <p className="text-sm text-muted-foreground">{selectedRequest.difficulty}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Deadline</label>
                                  <p className="text-sm text-muted-foreground">{new Date(selectedRequest.deadline).toLocaleDateString()}</p>
                                </div>
                              </div>
                              
                              <div>
                                <label className="text-sm font-medium">Description</label>
                                <p className="text-sm text-muted-foreground mt-1">{selectedRequest.description}</p>
                              </div>

                              {selectedRequest.uploadedFile && (
                                <div>
                                  <label className="text-sm font-medium">Uploaded File</label>
                                  <div className="mt-2 p-3 border rounded-lg bg-muted/50">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-2">
                                        {getFileIcon(selectedRequest.uploadedFile.type)}
                                        <div>
                                          <p className="font-medium text-sm">{selectedRequest.uploadedFile.name}</p>
                                          <p className="text-xs text-muted-foreground">{selectedRequest.uploadedFile.size}</p>
                                        </div>
                                      </div>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => handleFileDownload(selectedRequest.uploadedFile)}
                                      >
                                        <Download className="h-4 w-4 mr-1" />
                                        Download
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              )}

                              {selectedRequest.status === 'Pending' && (
                                <div className="space-y-4 border-t pt-4">
                                  <div>
                                    <label className="text-sm font-medium">Approval Remarks</label>
                                    <Textarea
                                      placeholder="Add remarks for approval/rejection..."
                                      value={approvalRemarks}
                                      onChange={(e) => setApprovalRemarks(e.target.value)}
                                      className="mt-2"
                                    />
                                  </div>
                                  
                                  <div className="flex gap-2">
                                   <Button 
                                      onClick={() => handleApproval(selectedRequest.id, 'approve')}
                                      className="bg-green-600 hover:bg-green-700"
                                    >
                                      <CheckCircle className="h-4 w-4 mr-2" />
                                      Accept & Generate
                                    </Button>
                                    <Button 
                                      variant="destructive"
                                      onClick={() => handleApproval(selectedRequest.id, 'reject')}
                                    >
                                      <XCircle className="h-4 w-4 mr-2" />
                                      Reject
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                      
                      {request.status === 'Pending' && (
                        <>
                          <Button 
                            size="sm" 
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleApproval(request.id, 'approve')}
                          >
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => handleApproval(request.id, 'reject')}
                          >
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                      
                      {/* Delete button for all requests */}
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDelete(request.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AITestRequests;

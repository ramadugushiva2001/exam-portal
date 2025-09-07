
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Building2, 
  Search, 
  Edit, 
  Users, 
  BookOpen, 
  Eye,
  MapPin,
  Phone,
  Mail,
  Settings,
  GraduationCap,
  Target,
  UserCheck,
  History,
  ExternalLink,
  TestTube,
  Calendar,
  Filter
} from 'lucide-react';
import { AddCollegeDialog } from '@/components/college/AddCollegeDialog';
import { DeleteCollegeDialog } from '@/components/college/DeleteCollegeDialog';
import { CollegeFeaturesTab } from '@/components/college/CollegeFeaturesTab';
import { EditCollegeDialog } from '@/components/college/EditCollegeDialog';
import { ViewTestsDialog } from '@/components/college/ViewTestsDialog';
import FilterDropdown from '@/components/common/FilterDropdown';
import { useToast } from '@/hooks/use-toast';

const CollegeManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCollege, setSelectedCollege] = useState(null);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [selectedStream, setSelectedStream] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  const [editingCollege, setEditingCollege] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [viewTestsDialog, setViewTestsDialog] = useState({ open: false, collegeName: '', selectedCategory: '' });
  const [colleges] = useState([
    { id: '1', name: 'ABC Engineering College', code: 'ABC001', city: 'Mumbai', state: 'Maharashtra', is_active: true, email: 'info@abc.edu', phone: '+91-123-456-7890' },
    { id: '2', name: 'XYZ Technical Institute', code: 'XYZ002', city: 'Pune', state: 'Maharashtra', is_active: true, email: 'contact@xyz.edu', phone: '+91-098-765-4321' }
  ]);
  const { toast } = useToast();

  // Demo data - no database calls needed
  const handleCollegeUpdated = () => {
    // Demo mode - no action needed
  };

  const batches = [
    { 
      id: 1, 
      name: "2024", 
      year: "2024", 
      totalStudents: 1240,
      streams: [
        { id: 11, name: "CSE", years: ["1st", "2nd", "3rd", "4th"] },
        { id: 12, name: "EEE", years: ["1st", "2nd", "3rd", "4th"] },
        { id: 13, name: "IT", years: ["1st", "2nd", "3rd", "4th"] }
      ]
    },
    { 
      id: 2, 
      name: "2025", 
      year: "2025", 
      totalStudents: 980,
      streams: [
        { id: 21, name: "CSE", years: ["1st", "2nd", "3rd"] },
        { id: 22, name: "ECE", years: ["1st", "2nd", "3rd"] }
      ]
    },
    { 
      id: 3, 
      name: "2026", 
      year: "2026", 
      totalStudents: 650,
      streams: [
        { id: 31, name: "CSE", years: ["1st", "2nd"] },
        { id: 32, name: "IT", years: ["1st", "2nd"] }
      ]
    }
  ];

  const yearSections = {
    "1st": { sections: ["A", "B", "C"], studentsPerSection: { "A": 45, "B": 42, "C": 38 } },
    "2nd": { sections: ["A", "B"], studentsPerSection: { "A": 48, "B": 44 } },
    "3rd": { sections: ["A", "B", "C"], studentsPerSection: { "A": 40, "B": 39, "C": 35 } },
    "4th": { sections: ["A"], studentsPerSection: { "A": 52 } }
  };

  const streams = [
    { id: 1, name: "Computer Science Engineering", code: "CSE", students: 450, batches: 3 },
    { id: 2, name: "Electronics & Communication", code: "ECE", students: 380, batches: 2 },
    { id: 3, name: "Mechanical Engineering", code: "MECH", students: 320, batches: 2 },
    { id: 4, name: "Information Technology", code: "IT", students: 290, batches: 2 }
  ];

  const students = [
    { id: 1, name: "Rahul Sharma", batch: "2024", stream: "CSE", year: "1st", section: "A", rollNo: "CSE001" },
    { id: 2, name: "Priya Patel", batch: "2024", stream: "ECE", year: "1st", section: "B", rollNo: "ECE001" },
    { id: 3, name: "Arjun Kumar", batch: "2023", stream: "MECH", year: "2nd", section: "A", rollNo: "MECH001" }
  ];

  const assignedTests = [
    { id: 1, title: "Data Structures Test", type: "Assessment", assignedDate: "2024-01-15", status: "Active", attempts: 45 },
    { id: 2, title: "Aptitude Practice", type: "Practice", assignedDate: "2024-01-12", status: "Completed", attempts: 78 },
    { id: 3, title: "TCS Mock Test", type: "Company-Specific", assignedDate: "2024-01-10", status: "Active", attempts: 23 }
  ];

  const filteredColleges = colleges.filter(college =>
    college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    college.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (college.city && college.city.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (college.state && college.state.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleEdit = (college: any) => {
    setEditingCollege(college);
    setEditDialogOpen(true);
  };

  const handleCollegeUpdated = () => {
    // Demo mode - no action needed
  };

  const handleAssign = (college: any) => {
    toast({
      title: "Assign Tests",
      description: `Opening test assignment for ${college.name}`,
    });
  };

  const handleAdminPortal = (college: any) => {
    const adminUrl = `/admin-portal/${college.code.toLowerCase()}`;
    window.open(adminUrl, '_blank');
    toast({
      title: "Admin Portal",
      description: `Opening ${college.name} admin portal in new tab`,
    });
  };

  // Filter configuration
  const filterGroups = [
    {
      id: 'status',
      label: 'Status',
      options: [
        { id: 'active', label: 'Active', value: 'Active' },
        { id: 'inactive', label: 'Inactive', value: 'Inactive' },
        { id: 'pending', label: 'Pending', value: 'Pending' },
      ],
    },
    {
      id: 'stream',
      label: 'Stream',
      options: [
        { id: 'cse', label: 'Computer Science', value: 'CSE' },
        { id: 'ece', label: 'Electronics & Communication', value: 'ECE' },
        { id: 'mech', label: 'Mechanical', value: 'MECH' },
        { id: 'it', label: 'Information Technology', value: 'IT' },
      ],
    },
  ];

  const handleFilterChange = (groupId: string, optionValue: string, checked: boolean) => {
    setSelectedFilters(prev => {
      const groupFilters = prev[groupId] || [];
      if (checked) {
        return { ...prev, [groupId]: [...groupFilters, optionValue] };
      } else {
        return { ...prev, [groupId]: groupFilters.filter(value => value !== optionValue) };
      }
    });
  };

  const clearFilters = () => {
    setSelectedFilters({});
  };

  const handleViewTests = (college: any, category?: string) => {
    setViewTestsDialog({ open: true, collegeName: college.name, selectedCategory: category || '' });
    toast({
      title: "View Tests",
      description: `Showing ${category ? category.toLowerCase() + ' ' : ''}tests for ${college.name}`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Building2 className="h-8 w-8" />
          College Management
        </h1>
        <div className="flex gap-2">
          <AddCollegeDialog />
          <DeleteCollegeDialog />
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search colleges by name, code, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <FilterDropdown
              filters={filterGroups}
              selectedFilters={selectedFilters}
              onFilterChange={handleFilterChange}
              onClearFilters={clearFilters}
            />
          </div>
        </CardContent>
      </Card>

      {/* College List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredColleges.map((college) => (
          <Card key={college.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{college.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{college.code}</p>
                </div>
                <Badge variant={college.is_active ? 'default' : 'secondary'}>
                  {college.is_active ? 'Active' : 'Inactive'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  {college.city}{college.state && `, ${college.state}`}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  {college.email}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  {college.phone}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 bg-muted/50 rounded">
                  <div className="text-lg font-bold">0</div>
                  <div className="text-xs text-muted-foreground">Students</div>
                </div>
                <div className="p-2 bg-muted/50 rounded">
                  <div className="text-lg font-bold">0</div>
                  <div className="text-xs text-muted-foreground">Batches</div>
                </div>
                <div className="p-2 bg-muted/50 rounded">
                  <div className="text-lg font-bold">0</div>
                  <div className="text-xs text-muted-foreground">Tests</div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setSelectedCollege(college)}
                >
                  <Eye className="h-4 w-4 mr-1" />
                  View
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => handleEdit(college)}
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => handleAdminPortal(college)}
                >
                  <ExternalLink className="h-4 w-4 mr-1" />
                  Admin
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* College Detail Modal/Panel */}
      {selectedCollege && (
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl">
                {selectedCollege.name} - Detailed View
              </CardTitle>
              <Button variant="outline" onClick={() => setSelectedCollege(null)}>
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="batches">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="batches" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Batches
                </TabsTrigger>
                <TabsTrigger value="streams" className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4" />
                  Streams
                </TabsTrigger>
                <TabsTrigger value="tests" className="flex items-center gap-2">
                  <TestTube className="h-4 w-4" />
                  Test Assignments
                </TabsTrigger>
                <TabsTrigger value="features" className="flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  Features
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="batches" className="mt-4">
                {!selectedBatch ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {batches.map((batch) => (
                      <Card key={batch.id} className="hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() => setSelectedBatch(batch)}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-semibold">Batch {batch.name}</h3>
                              <p className="text-sm text-muted-foreground">{batch.streams.length} Streams</p>
                            </div>
                            <Eye className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div className="text-center p-2 bg-muted/50 rounded">
                            <div className="font-bold">{batch.totalStudents}</div>
                            <div className="text-xs text-muted-foreground">Total Students</div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : !selectedStream ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => setSelectedBatch(null)}>
                        ← Back
                      </Button>
                      <h3 className="text-lg font-semibold">Batch {selectedBatch.name} - Streams</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {selectedBatch.streams.map((stream) => (
                        <Card key={stream.id} className="hover:shadow-md transition-shadow cursor-pointer"
                              onClick={() => setSelectedStream(stream)}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="font-semibold">{stream.name}</h3>
                                <p className="text-sm text-muted-foreground">{stream.years.length} Years</p>
                              </div>
                              <Eye className="h-5 w-5 text-muted-foreground" />
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ) : !selectedYear ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => setSelectedStream(null)}>
                        ← Back
                      </Button>
                      <h3 className="text-lg font-semibold">{selectedBatch.name} - {selectedStream.name} - Years</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {selectedStream.years.map((year) => (
                        <Card key={year} className="hover:shadow-md transition-shadow cursor-pointer"
                              onClick={() => setSelectedYear(year)}>
                          <CardContent className="p-4">
                            <div className="text-center">
                              <h3 className="font-semibold">{year} Year</h3>
                              <p className="text-sm text-muted-foreground">{yearSections[year]?.sections.length || 0} Sections</p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => setSelectedYear(null)}>
                        ← Back
                      </Button>
                      <h3 className="text-lg font-semibold">{selectedBatch.name} - {selectedStream.name} - {selectedYear} Year - Sections</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {yearSections[selectedYear]?.sections.map((section) => (
                        <Card key={section} className="hover:shadow-md transition-shadow">
                          <CardContent className="p-4">
                            <div className="text-center">
                              <h3 className="font-semibold">Section {section}</h3>
                              <div className="text-2xl font-bold text-primary">
                                {yearSections[selectedYear]?.studentsPerSection[section] || 0}
                              </div>
                              <p className="text-sm text-muted-foreground">Students</p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="streams" className="mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {streams.map((stream) => (
                    <Card key={stream.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold">{stream.name}</h3>
                            <p className="text-sm text-muted-foreground">{stream.code}</p>
                          </div>
                          <GraduationCap className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="text-center p-2 bg-muted/50 rounded">
                            <div className="font-bold">{stream.students}</div>
                            <div className="text-xs text-muted-foreground">Students</div>
                          </div>
                          <div className="text-center p-2 bg-muted/50 rounded">
                            <div className="font-bold">{stream.batches}</div>
                            <div className="text-xs text-muted-foreground">Batches</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="students" className="mt-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Student Management</h3>
                    <Badge>{students.length} Total Students</Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {students.map((student) => (
                      <Card key={student.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-semibold">{student.name}</h3>
                              <p className="text-sm text-muted-foreground">{student.rollNo}</p>
                            </div>
                            <Users className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span>Batch:</span>
                              <Badge variant="outline">{student.batch}</Badge>
                            </div>
                            <div className="flex justify-between">
                              <span>Stream:</span>
                              <span>{student.stream}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Year:</span>
                              <span>{student.year}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Section:</span>
                              <span>{student.section}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="tests" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Test Assignments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Category Tabs */}
                      <Tabs defaultValue="practice" className="w-full">
                        <TabsList className="grid w-full grid-cols-4">
                          <TabsTrigger value="practice">Practice</TabsTrigger>
                          <TabsTrigger value="assessment">Assessment</TabsTrigger>
                          <TabsTrigger value="mock">Mock Test</TabsTrigger>
                          <TabsTrigger value="company">Company-Specific</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="practice" className="mt-4">
                          <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                              <h4 className="font-medium">Practice Tests</h4>
                              <p className="text-sm text-muted-foreground">Practice tests assigned to this college</p>
                            </div>
                            <Button size="sm" variant="outline" onClick={() => handleViewTests(selectedCollege, 'Practice')}>
                              <Eye className="h-4 w-4 mr-1" />
                              View Tests
                            </Button>
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="assessment" className="mt-4">
                          <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                              <h4 className="font-medium">Assessment Tests</h4>
                              <p className="text-sm text-muted-foreground">Assessment tests assigned to this college</p>
                            </div>
                            <Button size="sm" variant="outline" onClick={() => handleViewTests(selectedCollege, 'Assessment')}>
                              <Eye className="h-4 w-4 mr-1" />
                              View Tests
                            </Button>
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="mock" className="mt-4">
                          <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                              <h4 className="font-medium">Mock Tests</h4>
                              <p className="text-sm text-muted-foreground">Mock tests assigned to this college</p>
                            </div>
                            <Button size="sm" variant="outline" onClick={() => handleViewTests(selectedCollege, 'Mock')}>
                              <Eye className="h-4 w-4 mr-1" />
                              View Tests
                            </Button>
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="company" className="mt-4">
                          <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                              <h4 className="font-medium">Company-Specific Tests</h4>
                              <p className="text-sm text-muted-foreground">Company-specific tests assigned to this college</p>
                            </div>
                            <Button size="sm" variant="outline" onClick={() => handleViewTests(selectedCollege, 'Company-Specific')}>
                              <Eye className="h-4 w-4 mr-1" />
                              View Tests
                            </Button>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="features">
                <CollegeFeaturesTab 
                  collegeId={selectedCollege.id} 
                  collegeName={selectedCollege.name} 
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}

      {/* Edit College Dialog */}
        <EditCollegeDialog
          college={editingCollege}
          open={editDialogOpen}
          onOpenChange={setEditDialogOpen}
          onCollegeUpdated={handleCollegeUpdated}
        />

      {/* View Tests Dialog */}
      <ViewTestsDialog
        open={viewTestsDialog.open}
        onOpenChange={(open) => setViewTestsDialog(prev => ({ ...prev, open }))}
        collegeName={viewTestsDialog.collegeName}
        selectedCategory={viewTestsDialog.selectedCategory}
      />
    </div>
  );
};

export default CollegeManagement;

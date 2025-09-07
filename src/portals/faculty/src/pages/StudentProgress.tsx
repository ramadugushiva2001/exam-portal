import React, { useState } from 'react';
import { Download, TrendingUp, User, BarChart3, Search, Eye, Filter } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const StudentProgress: React.FC = () => {
  const { students } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    batch: 'all',
    branchSection: 'all',
    testName: 'all',
    type: 'all',
    subject: 'all'
  });
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Enhanced student data with progress
  const enhancedStudents = students.map(student => ({
    ...student,
    testsAttempted: Math.floor(Math.random() * 15) + 5,
    progress: Math.floor(Math.random() * 100) + 1,
    testHistory: [
      { date: '2024-01-15', testName: 'assessment24-assessment-coding', testDisplayName: 'Data Structures Quiz', type: 'Assessment', subject: 'Coding', marks: 85 },
      { date: '2024-01-10', testName: 'company24-company-technical', testDisplayName: 'Database Theory', type: 'Company Specific', subject: 'Technical', marks: 78 },
      { date: '2024-01-05', testName: 'assessment24-assessment-reasoning', testDisplayName: 'Algorithm Analysis', type: 'Assessment', subject: 'Reasoning', marks: 92 },
      { date: '2024-01-12', testName: 'company24-company-verbal', testDisplayName: 'Communication Skills', type: 'Company Specific', subject: 'Verbal', marks: 76 },
      { date: '2024-01-08', testName: 'assessment24-assessment-arithmetic', testDisplayName: 'Math Fundamentals', type: 'Assessment', subject: 'Arithmetic', marks: 88 },
    ]
  }));

  // Available test names and filters
  const availableTestNames = ['all', 'assessment24-assessment-coding', 'company24-company-technical', 'assessment24-assessment-reasoning', 'company24-company-verbal', 'assessment24-assessment-arithmetic'];
  const availableTypes = ['all', 'Assessment', 'Company Specific'];
  const availableSubjects = ['all', 'Coding', 'Technical', 'Reasoning', 'Verbal', 'Arithmetic'];

  const filteredStudents = enhancedStudents.filter(student => {
    const matchesSearch = searchQuery === '' || 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesBatch = filters.batch === 'all' || student.batch === filters.batch;
    const matchesBranchSection = filters.branchSection === 'all' || 
      `${student.branch}-${student.section}` === filters.branchSection;
    
    // Filter by test name, type, and subject
    const matchesTestName = filters.testName === 'all' || 
      student.testHistory.some(test => test.testName === filters.testName);
    const matchesType = filters.type === 'all' || 
      student.testHistory.some(test => test.type === filters.type);
    const matchesSubject = filters.subject === 'all' || 
      student.testHistory.some(test => test.subject === filters.subject);
    
    return matchesSearch && matchesBatch && matchesBranchSection && matchesTestName && matchesType && matchesSubject;
  });

  // Mock performance data
  const getStudentProgress = (studentId: string) => ({
    totalTests: 8,
    completed: 6,
    average: 78,
    strengths: ['Problem Solving', 'Data Structures', 'Algorithms'],
    weaknesses: ['Database Design', 'System Architecture'],
    trend: 'improving'
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Student Progress</h1>
        <p className="text-muted-foreground">Track and analyze student performance across assessments</p>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="card-body space-y-4">
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input
              type="text"
              placeholder="Search by student name, ID, test name, or test code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-control pl-10"
            />
          </div>

          {/* Filter Dropdowns */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <div className="relative">
              <label className="form-label">Batch</label>
              <div className="filter-container-sleek">
                <select
                  value={filters.batch}
                  onChange={(e) => setFilters(prev => ({ ...prev, batch: e.target.value }))}
                  className="form-control"
                >
                  <option value="all">All Batches</option>
                  <option value="2026">2026</option>
                  <option value="2027">2027</option>
                  <option value="2028">2028</option>
                </select>
              </div>
            </div>

            <div className="relative">
              <label className="form-label">Branch & Section</label>
              <div className="filter-container-sleek">
                <select
                  value={filters.branchSection}
                  onChange={(e) => setFilters(prev => ({ ...prev, branchSection: e.target.value }))}
                  className="form-control"
                >
                  <option value="all">All Branches & Sections</option>
                  <option value="EEE-A">EEE-A</option>
                  <option value="ECE-B">ECE-B</option>
                  <option value="ME-C">ME-C</option>
                  <option value="CSE-A">CSE-A</option>
                  <option value="IT-B">IT-B</option>
                </select>
              </div>
            </div>

            <div className="relative">
              <label className="form-label">Test Name</label>
              <div className="filter-container-sleek">
                <select
                  value={filters.testName}
                  onChange={(e) => setFilters(prev => ({ ...prev, testName: e.target.value }))}
                  className="form-control"
                >
                  <option value="all">All Tests</option>
                  {availableTestNames.slice(1).map(testName => (
                    <option key={testName} value={testName}>{testName}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="relative">
              <label className="form-label">Test Type</label>
              <div className="filter-container-sleek">
                <select
                  value={filters.type}
                  onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
                  className="form-control"
                >
                  <option value="all">All Types</option>
                  {availableTypes.slice(1).map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="relative">
              <label className="form-label">Subject</label>
              <div className="filter-container-sleek">
                <select
                  value={filters.subject}
                  onChange={(e) => setFilters(prev => ({ ...prev, subject: e.target.value }))}
                  className="form-control"
                >
                  <option value="all">All Subjects</option>
                  {availableSubjects.slice(1).map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-end">
              <button className="w-full px-4 py-3 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white rounded-lg flex items-center justify-center space-x-2 transition-all duration-200 font-medium shadow-lg hover:shadow-xl">
                <Filter className="w-4 h-4" />
                <span>Apply Filters</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Student Table */}
      <div className="card">
        <div className="card-header flex items-center justify-between">
          <h3 className="text-lg font-semibold">Students ({filteredStudents.length})</h3>
          <div className="flex space-x-2">
            <button 
              onClick={() => {
                // Export filtered data as CSV
                const csvData = filteredStudents.map(student => 
                  `${student.name},${student.rollNumber},${student.testsAttempted},${student.batch}-${student.year}-${student.section},${student.progress}%`
                ).join('\n');
                const csvContent = `Name,Registration ID,Tests Attempted,Batch-Year-Section,Progress\n${csvData}`;
                const blob = new Blob([csvContent], { type: 'text/csv' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'filtered_student_progress_report.csv';
                a.click();
                window.URL.revokeObjectURL(url);
              }}
              className="btn-secondary flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Report</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted">
                <th className="text-left p-4 font-semibold">Name of Student</th>
                <th className="text-left p-4 font-semibold">Registration ID</th>
                <th className="text-left p-4 font-semibold">Name of Test</th>
                <th className="text-left p-4 font-semibold">Test Type</th>
                <th className="text-left p-4 font-semibold">Subject</th>
                <th className="text-center p-4 font-semibold">Tests Attempted</th>
                <th className="text-left p-4 font-semibold">Batch-Year-Section</th>
                <th className="text-left p-4 font-semibold">Progress</th>
                <th className="text-center p-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id} className="border-b hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-medium">{student.name}</td>
                  <td className="p-4">{student.rollNumber}</td>
                  <td className="p-4">
                    {student.testHistory.length > 0 && (
                      <div className="space-y-1">
                        {student.testHistory.slice(0, 2).map((test, idx) => (
                          <div key={idx} className="text-sm">{test.testDisplayName}</div>
                        ))}
                        {student.testHistory.length > 2 && (
                          <div className="text-xs text-muted-foreground">+{student.testHistory.length - 2} more</div>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    {student.testHistory.length > 0 && (
                      <div className="space-y-1">
                        {student.testHistory.slice(0, 2).map((test, idx) => (
                          <span key={idx} className={`px-2 py-1 text-xs rounded ${
                            test.type === 'Assessment' ? 'bg-primary/10 text-primary' : 'bg-success/10 text-success'
                          }`}>
                            {test.type}
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    {student.testHistory.length > 0 && (
                      <div className="space-y-1">
                        {student.testHistory.slice(0, 2).map((test, idx) => (
                          <div key={idx} className="text-sm">{test.subject}</div>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="p-4 text-center">{student.testsAttempted}</td>
                  <td className="p-4">{student.batch}-{student.year}-{student.section}</td>
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="progress w-20">
                        <div 
                          className={`progress-bar ${student.progress >= 70 ? 'progress-bar-success' : 'progress-bar-primary'}`}
                          style={{ width: `${student.progress}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{student.progress}%</span>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <button 
                        onClick={() => {
                          setSelectedStudent(student.id);
                          setShowDetailModal(true);
                        }}
                        className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white px-3 py-2 rounded-lg text-sm flex items-center space-x-1 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View</span>
                      </button>
                      <button 
                        onClick={() => {
                          // Create and download student-specific full report (unfiltered)
                          const studentData = enhancedStudents.find(s => s.id === student.id);
                          const csvContent = `Student Name,Registration ID,Test Name,Date,Type,Subject,Marks\n${studentData?.testHistory.map(t => `${studentData.name},${studentData.rollNumber},${t.testDisplayName},${t.date},${t.type},${t.subject},${t.marks}`).join('\n')}`;
                          const blob = new Blob([csvContent], { type: 'text/csv' });
                          const url = window.URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `${studentData?.name}_full_report.csv`;
                          a.click();
                          window.URL.revokeObjectURL(url);
                        }}
                        className="bg-gradient-to-r from-success to-success/90 hover:from-success/90 hover:to-success text-white px-3 py-2 rounded-lg text-sm flex items-center space-x-1 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                      >
                        <Download className="w-4 h-4" />
                        <span>Report</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Detail Modal */}
      {showDetailModal && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="card-header flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Student Performance Summary</h2>
                <p className="text-muted-foreground">
                  {enhancedStudents.find(s => s.id === selectedStudent)?.name} - 
                  {enhancedStudents.find(s => s.id === selectedStudent)?.rollNumber}
                </p>
              </div>
              <button 
                onClick={() => setShowDetailModal(false)}
                className="btn-secondary"
              >
                ×
              </button>
            </div>

            <div className="card-body space-y-6">
              {/* Filters in Modal */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="relative">
                  <label className="form-label">Filter by Type</label>
                  <div className="filter-container-sleek">
                    <select 
                      value={filters.type}
                      onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
                      className="form-control"
                    >
                      <option value="all">All Types</option>
                      {availableTypes.slice(1).map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="relative">
                  <label className="form-label">Filter by Subject</label>
                  <div className="filter-container-sleek">
                    <select 
                      value={filters.subject}
                      onChange={(e) => setFilters(prev => ({ ...prev, subject: e.target.value }))}
                      className="form-control"
                    >
                      <option value="all">All Subjects</option>
                      {availableSubjects.slice(1).map(subject => (
                        <option key={subject} value={subject}>{subject}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="card border bg-primary/5">
                  <div className="card-body text-center">
                    <h3 className="text-2xl font-bold text-primary">
                      {enhancedStudents.find(s => s.id === selectedStudent)?.testsAttempted}
                    </h3>
                    <p className="text-sm text-muted-foreground">Total Tests Conducted</p>
                  </div>
                </div>
                <div className="card border bg-success/5">
                  <div className="card-body text-center">
                    <h3 className="text-2xl font-bold text-success">
                      {Math.floor(Math.random() * 10) + 5}
                    </h3>
                    <p className="text-sm text-muted-foreground">Lab Specific Tests</p>
                  </div>
                </div>
                <div className="card border bg-warning/5">
                  <div className="card-body text-center">
                    <h3 className="text-2xl font-bold text-warning">
                      {Math.floor(Math.random() * 8) + 3}
                    </h3>
                    <p className="text-sm text-muted-foreground">Class Specific Tests</p>
                  </div>
                </div>
              </div>

              {/* Test History Table */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Test History</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border border-border rounded">
                    <thead>
                      <tr className="bg-muted">
                        <th className="text-left p-3 border-b">Date of Test</th>
                        <th className="text-left p-3 border-b">Test Name</th>
                        <th className="text-left p-3 border-b">Type</th>
                        <th className="text-left p-3 border-b">Subject</th>
                        <th className="text-center p-3 border-b">Marks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enhancedStudents.find(s => s.id === selectedStudent)?.testHistory
                        .filter(test => {
                          const matchesType = filters.type === 'all' || test.type === filters.type;
                          const matchesSubject = filters.subject === 'all' || test.subject === filters.subject;
                          return matchesType && matchesSubject;
                        })
                        .map((test, index) => (
                        <tr key={index} className="border-b">
                          <td className="p-3">{test.date}</td>
                          <td className="p-3">{test.testDisplayName}</td>
                          <td className="p-3">
                            <span className={`px-2 py-1 text-xs rounded ${
                              test.type === 'Assessment' ? 'bg-primary/10 text-primary' : 'bg-success/10 text-success'
                            }`}>
                              {test.type}
                            </span>
                          </td>
                          <td className="p-3">{test.subject}</td>
                          <td className="p-3 text-center font-semibold">{test.marks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Download Report Section */}
              <div className="border border-border rounded p-4">
                <h3 className="text-lg font-semibold mb-4">Download Report</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Filter by Type</label>
                    <select className="form-control">
                      <option>All</option>
                      <option>Lab Specific</option>
                      <option>Class Specific</option>
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Filter by Subject</label>
                    <select className="form-control">
                      <option>All</option>
                      <option>Coding</option>
                      <option>Technical</option>
                      <option>Maths</option>
                    </select>
                  </div>
                </div>
                <div className="flex space-x-2 mt-4">
                  <button 
                    onClick={() => {
                      const student = enhancedStudents.find(s => s.id === selectedStudent);
                      window.print(); // Simple PDF export via print
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                  <button 
                    onClick={() => {
                      const student = enhancedStudents.find(s => s.id === selectedStudent);
                      const filteredTests = student?.testHistory.filter(test => {
                        const matchesType = filters.type === 'all' || test.type === filters.type;
                        const matchesSubject = filters.subject === 'all' || test.subject === filters.subject;
                        return matchesType && matchesSubject;
                      });
                      const csvContent = `Date,Test Name,Type,Subject,Marks\n${filteredTests?.map(t => `${t.date},${t.testDisplayName},${t.type},${t.subject},${t.marks}`).join('\n')}`;
                      const blob = new Blob([csvContent], { type: 'text/csv' });
                      const url = window.URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `${student?.name}_filtered_report.csv`;
                      a.click();
                      window.URL.revokeObjectURL(url);
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Excel</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentProgress;
import React, { useState } from 'react';
import { Eye, Edit, Trash2, Search, Filter, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { useToast } from '../hooks/use-toast';
import EditTestModal from '../components/EditTestModal';
import ViewTestModal from '../components/ViewTestModal';

const Tests: React.FC = () => {
  const navigate = useNavigate();
  const { tests, deleteTest } = useApp();
  const { toast } = useToast();

  const [filters, setFilters] = useState({
    subject: '',
    type: '',
    difficulty: '',
    search: ''
  });

  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);
  const [editingTest, setEditingTest] = useState<any>(null);
  const [viewingTest, setViewingTest] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'admin' | 'faculty'>('admin');

  // Mock data for admin assigned tests (read-only)
  const adminAssignedTests = [
    {
      id: 'admin-1',
      title: 'Annual Programming Assessment',
      subject: 'Coding',
      type: 'class',
      difficulty: 'Advanced',
      className: 'CSE-A',
      duration: 180,
      questions: 25,
      assigned: true,
      createdAt: '2024-01-10',
      assignedBy: 'Admin',
      maxMarks: 100
    },
    {
      id: 'admin-2',
      title: 'Database Management Systems Test',
      subject: 'Technical',
      type: 'lab',
      difficulty: 'Intermediate',
      labName: 'DBMS Lab',
      duration: 120,
      questions: 20,
      assigned: true,
      createdAt: '2024-01-12',
      assignedBy: 'Admin',
      maxMarks: 80
    }
  ];

  // Faculty created tests (editable)
  const facultyTests = tests.filter(test => !test.assignedBy || test.assignedBy !== 'Admin');

  const currentTests = activeTab === 'admin' ? adminAssignedTests : facultyTests;

  const filteredTests = currentTests.filter(test => {
    return (
      (filters.subject === '' || test.subject === filters.subject) &&
      (filters.type === '' || test.type === filters.type) &&
      (filters.difficulty === '' || test.difficulty === filters.difficulty) &&
      (filters.search === '' || 
        test.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        test.subject.toLowerCase().includes(filters.search.toLowerCase())
      )
    );
  });

  const handleDelete = (testId: string) => {
    deleteTest(testId);
    setShowDeleteModal(null);
    toast({
      title: "Test Deleted",
      description: "The test has been successfully deleted.",
    });
  };

  const handleEditTest = (test: any) => {
    setEditingTest(test);
  };

  const handleViewTest = (test: any) => {
    setViewingTest(test);
  };

  const handleSaveTest = (updatedTest: any) => {
    toast({
      title: "Test Updated",
      description: "Test has been successfully updated.",
    });
    setEditingTest(null);
  };

  const getStatusBadge = (assigned: boolean) => {
    return assigned ? (
      <span className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
        Assigned
      </span>
    ) : (
      <span className="px-2 py-1 bg-warning/10 text-warning text-xs font-medium rounded-full">
        Draft
      </span>
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Basic': return 'text-success bg-success/10';
      case 'Intermediate': return 'text-warning bg-warning/10';
      case 'Advanced': return 'text-destructive bg-destructive/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tests</h1>
          <p className="text-muted-foreground">Manage tests assigned by admin and your created tests</p>
        </div>
        <button
          onClick={() => navigate('/create-test')}
          className="bg-success hover:bg-success/90 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Test</span>
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="bg-card rounded-xl border border-input p-1 inline-flex">
        <button
          onClick={() => setActiveTab('admin')}
          className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
            activeTab === 'admin'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
          }`}
        >
          Tests Assigned by Admin
        </button>
        <button
          onClick={() => setActiveTab('faculty')}
          className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
            activeTab === 'faculty'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
          }`}
        >
          My Tests (Faculty Created)
        </button>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-xl border border-input p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-6 bg-primary rounded-full"></div>
          <h3 className="text-lg font-semibold text-foreground">Filter Tests</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input
              type="text"
              placeholder="Search tests..."
              value={filters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              className="w-full pl-10 pr-4 py-3 border-2 border-input focus:border-primary rounded-lg bg-background transition-all duration-200"
            />
          </div>

          {/* Subject Filter */}
          <select
            value={filters.subject}
            onChange={(e) => setFilters(prev => ({ ...prev, subject: e.target.value }))}
            className="w-full px-4 py-3 border-2 border-input focus:border-primary rounded-lg bg-background transition-all duration-200"
          >
            <option value="">All Subjects</option>
            <option value="Arithmetic">Arithmetic</option>
            <option value="Reasoning">Reasoning</option>
            <option value="Verbal">Verbal</option>
            <option value="Technical">Technical</option>
            <option value="Coding">Coding</option>
          </select>

          {/* Type Filter */}
          <select
            value={filters.type}
            onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
            className="w-full px-4 py-3 border-2 border-input focus:border-primary rounded-lg bg-background transition-all duration-200"
          >
            <option value="">All Types</option>
            <option value="lab">Lab Specific</option>
            <option value="class">Class Specific</option>
          </select>

          {/* Difficulty Filter */}
          <select
            value={filters.difficulty}
            onChange={(e) => setFilters(prev => ({ ...prev, difficulty: e.target.value }))}
            className="w-full px-4 py-3 border-2 border-input focus:border-primary rounded-lg bg-background transition-all duration-200"
          >
            <option value="">All Difficulty</option>
            <option value="Basic">Basic</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* Tests Table */}
      <div className="bg-card rounded-xl border border-input shadow-sm">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold text-foreground">
            {activeTab === 'admin' ? 'Tests Assigned by Admin' : 'My Tests (Faculty Created)'}
          </h3>
          <p className="text-sm text-muted-foreground">
            {activeTab === 'admin' 
              ? 'Read-only tests assigned by administration' 
              : 'Tests created by you with full edit permissions'
            }
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 font-semibold text-foreground">Test Name</th>
                <th className="text-left p-4 font-semibold text-foreground">Type</th>
                <th className="text-left p-4 font-semibold text-foreground">Subject</th>
                <th className="text-left p-4 font-semibold text-foreground">Difficulty</th>
                <th className="text-left p-4 font-semibold text-foreground">Location</th>
                <th className="text-left p-4 font-semibold text-foreground">Duration</th>
                <th className="text-left p-4 font-semibold text-foreground">Status</th>
                <th className="text-left p-4 font-semibold text-foreground">Date</th>
                <th className="text-center p-4 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTests.length > 0 ? (
                filteredTests.map((test) => (
                  <tr key={test.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <div>
                        <p className="font-medium text-foreground">{test.title}</p>
                        <p className="text-sm text-muted-foreground">{test.questions} questions</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full capitalize">
                        {test.type}
                      </span>
                    </td>
                    <td className="p-4 text-foreground">{test.subject}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(test.difficulty)}`}>
                        {test.difficulty}
                      </span>
                    </td>
                    <td className="p-4 text-foreground">
                      {test.type === 'lab' ? test.labName : test.className}
                    </td>
                    <td className="p-4 text-foreground">{test.duration} min</td>
                    <td className="p-4">{getStatusBadge(test.assigned)}</td>
                    <td className="p-4 text-foreground">{test.createdAt}</td>
                    <td className="p-4">
                      <div className="flex items-center justify-center space-x-2">
                        {/* View Button - Always Available */}
                        <button 
                          onClick={() => handleViewTest(test)}
                          className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                          title="View Test"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        
                        {/* Edit and Delete - Only for Faculty Created Tests */}
                        {activeTab === 'faculty' && (
                          <>
                            <button 
                              onClick={() => handleEditTest(test)}
                              className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                              title="Edit Test"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setShowDeleteModal(test.id)}
                              className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                              title="Delete Test"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-muted-foreground">
                    No tests found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card p-6 rounded-xl shadow-xl max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-foreground mb-2">Delete Test</h3>
            <p className="text-muted-foreground mb-6">
              Are you sure you want to delete this test? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteModal(null)}
                className="btn-academic-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showDeleteModal)}
                className="btn-academic-danger"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Test Modal */}
      {editingTest && (
        <EditTestModal
          test={editingTest}
          isOpen={!!editingTest}
          onClose={() => setEditingTest(null)}
          onSave={handleSaveTest}
        />
      )}

      {/* View Test Modal */}
      {viewingTest && (
        <ViewTestModal
          test={viewingTest}
          isOpen={!!viewingTest}
          onClose={() => setViewingTest(null)}
          readOnly={activeTab === 'admin'}
        />
      )}
    </div>
  );
};

export default Tests;
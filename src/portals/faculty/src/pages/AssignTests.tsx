import React, { useState } from 'react';
import { Users, Clock, AlertCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useToast } from '../hooks/use-toast';

const AssignTests: React.FC = () => {
  const { tests, students, updateTest } = useApp();
  const { toast } = useToast();

  const [assignmentData, setAssignmentData] = useState({
    testId: '',
    batch: '',
    branch: '',
    section: '',
    timeAllocation: '',
    instructions: '',
    reAttempts: '1',
    deadline: ''
  });

  const availableTests = tests.filter(test => !test.assigned);

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!assignmentData.testId) {
      toast({
        title: "Error",
        description: "Please select a test to assign.",
        variant: "destructive",
      });
      return;
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    updateTest(assignmentData.testId, { assigned: true });

    toast({
      title: "Test Assigned Successfully!",
      description: `Test has been assigned to ${assignmentData.branch} students.`,
    });

    setAssignmentData({
      testId: '',
      batch: '',
      branch: '',
      section: '',
      timeAllocation: '',
      instructions: '',
      reAttempts: '1',
      deadline: ''
    });
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Assign Tests</h1>
        <p className="text-muted-foreground">Assign tests to students and manage assessment schedules</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Assignment Form */}
        <div className="lg:col-span-2">
          <div className="form-academic">
            <h3 className="text-xl font-semibold text-foreground mb-6">Create Assignment</h3>
            
            <form onSubmit={handleAssign} className="space-y-6">
              {/* Test Selection */}
              <div className="relative">
                <label className="label-academic">Select Test *</label>
                <div className="filter-container-sleek">
                  <select
                    value={assignmentData.testId}
                    onChange={(e) => setAssignmentData(prev => ({ ...prev, testId: e.target.value }))}
                    className="input-academic"
                    required
                  >
                    <option value="">Choose a test to assign</option>
                    {availableTests.map(test => (
                      <option key={test.id} value={test.id}>
                        {test.title} - {test.type === 'lab' ? test.labName : test.className}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Batch */}
                <div className="relative">
                  <label className="label-academic">Batch</label>
                  <div className="filter-container-sleek">
                    <select
                      value={assignmentData.batch}
                      onChange={(e) => setAssignmentData(prev => ({ ...prev, batch: e.target.value }))}
                      className="input-academic"
                    >
                      <option value="">Select Batch</option>
                      <option value="2023-2027">2023-2027</option>
                      <option value="2022-2026">2022-2026</option>
                      <option value="2021-2025">2021-2025</option>
                    </select>
                  </div>
                </div>

                {/* Branch */}
                <div className="relative">
                  <label className="label-academic">Branch</label>
                  <div className="filter-container-sleek">
                    <select
                      value={assignmentData.branch}
                      onChange={(e) => setAssignmentData(prev => ({ ...prev, branch: e.target.value }))}
                      className="input-academic"
                    >
                      <option value="">Select Branch</option>
                      <option value="Computer Science">Computer Science</option>
                      <option value="Information Technology">Information Technology</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Mechanical">Mechanical</option>
                    </select>
                  </div>
                </div>

                {/* Section */}
                <div className="relative">
                  <label className="label-academic">Section</label>
                  <div className="filter-container-sleek">
                    <select
                      value={assignmentData.section}
                      onChange={(e) => setAssignmentData(prev => ({ ...prev, section: e.target.value }))}
                      className="input-academic"
                    >
                      <option value="">Select Section</option>
                      <option value="A">Section A</option>
                      <option value="B">Section B</option>
                      <option value="C">Section C</option>
                    </select>
                  </div>
                </div>

                {/* Time Allocation */}
                <div>
                  <label className="label-academic">Time Allocation (hours)</label>
                  <input
                    type="number"
                    value={assignmentData.timeAllocation}
                    onChange={(e) => setAssignmentData(prev => ({ ...prev, timeAllocation: e.target.value }))}
                    className="input-academic"
                    placeholder="Enter time in hours"
                    min="1"
                  />
                </div>

                {/* Re-attempts */}
                <div>
                  <label className="label-academic">Re-attempt Options</label>
                  <select
                    value={assignmentData.reAttempts}
                    onChange={(e) => setAssignmentData(prev => ({ ...prev, reAttempts: e.target.value }))}
                    className="input-academic"
                  >
                    <option value="1">1 Attempt</option>
                    <option value="2">2 Attempts</option>
                    <option value="3">3 Attempts</option>
                    <option value="unlimited">Unlimited</option>
                  </select>
                </div>

                {/* Deadline */}
                <div>
                  <label className="label-academic">Deadline</label>
                  <input
                    type="datetime-local"
                    value={assignmentData.deadline}
                    onChange={(e) => setAssignmentData(prev => ({ ...prev, deadline: e.target.value }))}
                    className="input-academic"
                  />
                </div>
              </div>

              {/* Instructions */}
              <div>
                <label className="label-academic">Special Instructions</label>
                <textarea
                  value={assignmentData.instructions}
                  onChange={(e) => setAssignmentData(prev => ({ ...prev, instructions: e.target.value }))}
                  rows={6}
                  className="input-academic resize-none min-h-[120px] rounded-lg border-2 border-border focus:border-primary p-4"
                  placeholder="Enter any special instructions for students..."
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-success to-success/90 hover:from-success/90 hover:to-success text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl"
                >
                  <Users className="w-4 h-4" />
                  <span>Assign Test</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="card-academic p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Assignment Overview</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Available Tests</span>
                <span className="font-semibold text-foreground">{availableTests.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total Students</span>
                <span className="font-semibold text-foreground">{students.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Active Assignments</span>
                <span className="font-semibold text-foreground">{tests.filter(t => t.assigned).length}</span>
              </div>
            </div>
          </div>

          {/* Recent Assignments */}
          <div className="card-academic p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Recent Assignments</h3>
            <div className="space-y-3">
              {tests.filter(t => t.assigned).slice(0, 3).map(test => (
                <div key={test.id} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                  <Clock className="w-4 h-4 text-primary" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{test.title}</p>
                    <p className="text-xs text-muted-foreground">{test.createdAt}</p>
                  </div>
                </div>
              ))}
              {tests.filter(t => t.assigned).length === 0 && (
                <div className="text-center py-4">
                  <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No assignments yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignTests;
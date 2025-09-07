import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

interface Test {
  id: string;
  title: string;
  subject: string;
  type: 'lab' | 'class';
  difficulty: string;
  duration: number;
  questions: number;
  labName?: string;
  className?: string;
  description: string;
  instructions: string;
  maxMarks: number;
  passingMarks: number;
}

interface EditTestModalProps {
  test: Test;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedTest: Test) => void;
}

const EditTestModal: React.FC<EditTestModalProps> = ({ test, isOpen, onClose, onSave }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<Test>(test);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setFormData(test);
    setErrors({});
  }, [test]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = 'Test title is required';
    if (!formData.subject) newErrors.subject = 'Subject is required';
    if (!formData.difficulty) newErrors.difficulty = 'Difficulty level is required';
    if (formData.duration <= 0) newErrors.duration = 'Duration must be greater than 0';
    if (formData.questions <= 0) newErrors.questions = 'Number of questions must be greater than 0';
    if (formData.maxMarks <= 0) newErrors.maxMarks = 'Maximum marks must be greater than 0';
    if (formData.passingMarks <= 0) newErrors.passingMarks = 'Passing marks must be greater than 0';
    if (formData.passingMarks > formData.maxMarks) newErrors.passingMarks = 'Passing marks cannot exceed maximum marks';
    
    if (formData.type === 'lab' && !formData.labName?.trim()) {
      newErrors.labName = 'Lab name is required for lab-specific tests';
    }
    if (formData.type === 'class' && !formData.className?.trim()) {
      newErrors.className = 'Class name is required for class-specific tests';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors before saving.",
        variant: "destructive"
      });
      return;
    }

    onSave(formData);
    toast({
      title: "Test Updated",
      description: "Test has been successfully updated.",
    });
    onClose();
  };

  const handleInputChange = (field: keyof Test, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-input">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border bg-gradient-to-r from-primary/5 to-primary/10">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Edit Test</h2>
            <p className="text-muted-foreground">Update test details and settings</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="bg-background/50 rounded-xl p-6 border border-input space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-primary rounded-full"></div>
              <h3 className="text-lg font-semibold text-foreground">Basic Information</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Test Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className={`w-full px-4 py-3 border-2 rounded-lg bg-background transition-all duration-200 ${
                    errors.title ? 'border-destructive focus:border-destructive' : 'border-input focus:border-primary'
                  }`}
                  placeholder="Enter test title"
                />
                {errors.title && (
                  <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.title}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Subject *
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  className={`w-full px-4 py-3 border-2 rounded-lg bg-background transition-all duration-200 ${
                    errors.subject ? 'border-destructive focus:border-destructive' : 'border-input focus:border-primary'
                  }`}
                >
                  <option value="">Select Subject</option>
                  <option value="Arithmetic">Arithmetic</option>
                  <option value="Reasoning">Reasoning</option>
                  <option value="Verbal">Verbal</option>
                  <option value="Technical">Technical</option>
                  <option value="Coding">Coding</option>
                </select>
                {errors.subject && (
                  <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Test Type *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => handleInputChange('type', e.target.value as 'lab' | 'class')}
                  className="w-full px-4 py-3 border-2 border-input focus:border-primary rounded-lg bg-background transition-all duration-200"
                >
                  <option value="lab">Lab Specific</option>
                  <option value="class">Class Specific</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Difficulty Level *
                </label>
                <select
                  value={formData.difficulty}
                  onChange={(e) => handleInputChange('difficulty', e.target.value)}
                  className={`w-full px-4 py-3 border-2 rounded-lg bg-background transition-all duration-200 ${
                    errors.difficulty ? 'border-destructive focus:border-destructive' : 'border-input focus:border-primary'
                  }`}
                >
                  <option value="">Select Difficulty</option>
                  <option value="Basic">Basic</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                {errors.difficulty && (
                  <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.difficulty}
                  </p>
                )}
              </div>
            </div>

            {/* Location Field */}
            {formData.type === 'lab' ? (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Lab Name *
                </label>
                <input
                  type="text"
                  value={formData.labName || ''}
                  onChange={(e) => handleInputChange('labName', e.target.value)}
                  className={`w-full px-4 py-3 border-2 rounded-lg bg-background transition-all duration-200 ${
                    errors.labName ? 'border-destructive focus:border-destructive' : 'border-input focus:border-primary'
                  }`}
                  placeholder="Enter lab name"
                />
                {errors.labName && (
                  <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.labName}
                  </p>
                )}
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Class Name *
                </label>
                <input
                  type="text"
                  value={formData.className || ''}
                  onChange={(e) => handleInputChange('className', e.target.value)}
                  className={`w-full px-4 py-3 border-2 rounded-lg bg-background transition-all duration-200 ${
                    errors.className ? 'border-destructive focus:border-destructive' : 'border-input focus:border-primary'
                  }`}
                  placeholder="Enter class name"
                />
                {errors.className && (
                  <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.className}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Test Configuration */}
          <div className="bg-background/50 rounded-xl p-6 border border-input space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-primary rounded-full"></div>
              <h3 className="text-lg font-semibold text-foreground">Test Configuration</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Duration (minutes) *
                </label>
                <input
                  type="number"
                  value={formData.duration}
                  onChange={(e) => handleInputChange('duration', parseInt(e.target.value) || 0)}
                  className={`w-full px-4 py-3 border-2 rounded-lg bg-background transition-all duration-200 ${
                    errors.duration ? 'border-destructive focus:border-destructive' : 'border-input focus:border-primary'
                  }`}
                  min="1"
                />
                {errors.duration && (
                  <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.duration}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Number of Questions *
                </label>
                <input
                  type="number"
                  value={formData.questions}
                  onChange={(e) => handleInputChange('questions', parseInt(e.target.value) || 0)}
                  className={`w-full px-4 py-3 border-2 rounded-lg bg-background transition-all duration-200 ${
                    errors.questions ? 'border-destructive focus:border-destructive' : 'border-input focus:border-primary'
                  }`}
                  min="1"
                />
                {errors.questions && (
                  <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.questions}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Maximum Marks *
                </label>
                <input
                  type="number"
                  value={formData.maxMarks}
                  onChange={(e) => handleInputChange('maxMarks', parseInt(e.target.value) || 0)}
                  className={`w-full px-4 py-3 border-2 rounded-lg bg-background transition-all duration-200 ${
                    errors.maxMarks ? 'border-destructive focus:border-destructive' : 'border-input focus:border-primary'
                  }`}
                  min="1"
                />
                {errors.maxMarks && (
                  <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.maxMarks}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Passing Marks *
                </label>
                <input
                  type="number"
                  value={formData.passingMarks}
                  onChange={(e) => handleInputChange('passingMarks', parseInt(e.target.value) || 0)}
                  className={`w-full px-4 py-3 border-2 rounded-lg bg-background transition-all duration-200 ${
                    errors.passingMarks ? 'border-destructive focus:border-destructive' : 'border-input focus:border-primary'
                  }`}
                  min="1"
                />
                {errors.passingMarks && (
                  <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.passingMarks}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Assignment Filters */}
          <div className="bg-background/50 rounded-xl p-6 border border-input space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-primary rounded-full"></div>
              <h3 className="text-lg font-semibold text-foreground">Assignment Filters</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Branch
                </label>
                <select
                  className="w-full px-4 py-3 border-2 border-input focus:border-primary rounded-lg bg-background transition-all duration-200"
                >
                  <option value="">Select Branch</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Mechanical">Mechanical</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Batch
                </label>
                <select
                  className="w-full px-4 py-3 border-2 border-input focus:border-primary rounded-lg bg-background transition-all duration-200"
                >
                  <option value="">Select Batch</option>
                  <option value="2023-2027">2023-2027</option>
                  <option value="2022-2026">2022-2026</option>
                  <option value="2021-2025">2021-2025</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Section
                </label>
                <select
                  className="w-full px-4 py-3 border-2 border-input focus:border-primary rounded-lg bg-background transition-all duration-200"
                >
                  <option value="">Select Section</option>
                  <option value="A">Section A</option>
                  <option value="B">Section B</option>
                  <option value="C">Section C</option>
                </select>
              </div>
            </div>
          </div>

          {/* Description and Instructions */}
          <div className="bg-background/50 rounded-xl p-6 border border-input space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-primary rounded-full"></div>
              <h3 className="text-lg font-semibold text-foreground">Additional Details</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Test Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-input focus:border-primary rounded-lg bg-background transition-all duration-200 h-32 resize-none"
                  placeholder="Brief description of the test..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Test Instructions
                </label>
                <textarea
                  value={formData.instructions}
                  onChange={(e) => handleInputChange('instructions', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-input focus:border-primary rounded-lg bg-background transition-all duration-200 h-32 resize-none"
                  placeholder="Instructions for students..."
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border-2 border-input text-muted-foreground rounded-lg hover:bg-muted hover:text-foreground transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-success text-white rounded-lg hover:bg-success/90 transition-all duration-200 flex items-center gap-2 font-medium"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTestModal;
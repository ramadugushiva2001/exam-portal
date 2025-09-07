import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, Save } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useToast } from '../hooks/use-toast';

const CreateTest: React.FC = () => {
  const navigate = useNavigate();
  const { addTest } = useApp();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    type: '' as 'lab' | 'class' | '',
    subject: '',
    difficulty: '' as 'Basic' | 'Intermediate' | 'Advanced' | '',
    labName: '',
    className: '',
    duration: '',
    questions: '',
    format: '',
    description: '',
    batch: '',
    branch: '',
    section: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const testTypes = [
    { value: 'lab', label: 'Lab Specific', options: ['Record', 'Assessment', 'Internal Assessment'] },
    { value: 'class', label: 'Class Specific', options: ['Theory Test', 'Practical Exam', 'Quiz'] }
  ];

  const formats = ['pdf', 'excel', 'word', 'docx', 'ppt', 'csv', 'jpg', 'png'];
  const subjects = ['Technical', 'Coding', 'Theory', 'Practical'];
  const difficulties = ['Basic', 'Intermediate', 'Advanced'];
  const branches = ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical'];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = 'Question/Title is required';
    if (!formData.type) newErrors.type = 'Test type is required';
    if (!formData.subject) newErrors.subject = 'Subject is required';
    if (!formData.difficulty) newErrors.difficulty = 'Difficulty level is required';
    if (!formData.duration) newErrors.duration = 'Duration is required';
    if (!formData.questions) newErrors.questions = 'Number of questions is required';
    if (!formData.format) newErrors.format = 'Format is required';
    if (!formData.branch) newErrors.branch = 'Branch is required';

    if (formData.type === 'lab' && !formData.labName.trim()) {
      newErrors.labName = 'Lab name is required for lab-specific tests';
    }

    if (formData.type === 'class' && !formData.className.trim()) {
      newErrors.className = 'Class description is required for class-specific tests';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      addTest({
        title: formData.title,
        type: formData.type as 'lab' | 'class',
        subject: formData.subject,
        difficulty: formData.difficulty as 'Basic' | 'Intermediate' | 'Advanced',
        labName: formData.type === 'lab' ? formData.labName : undefined,
        className: formData.type === 'class' ? formData.className : undefined,
        duration: parseInt(formData.duration),
        questions: parseInt(formData.questions),
        format: formData.format
      });

      toast({
        title: "Test Created Successfully!",
        description: "Your test has been created and saved to My Tests.",
      });

      navigate('/my-tests');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create test. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/faculty-dashboard')}
            className="btn-academic-secondary flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Create New Test</h1>
            <p className="text-muted-foreground">Design a new assessment for your students</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="form-academic">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Question/Title */}
            <div className="lg:col-span-2">
              <label className="label-academic">Enter Question/Test Title *</label>
              <div className="filter-container-sleek">
                <textarea
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  rows={4}
                  className={`input-academic resize-none min-h-[120px] ${errors.title ? 'border-destructive' : ''}`}
                  placeholder="Enter the main question or test title with detailed description..."
                />
              </div>
              {errors.title && <p className="text-destructive text-sm mt-1">{errors.title}</p>}
            </div>

            {/* Test Type */}
            <div>
              <label className="label-academic">Test Type *</label>
              <div className="filter-container-sleek">
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className={`input-academic ${errors.type ? 'border-destructive' : ''}`}
                >
                  <option value="">Select Test Type</option>
                  {testTypes.map(type => (
                    <optgroup key={type.value} label={type.label}>
                      {type.options.map(option => (
                        <option key={option} value={type.value}>{option}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              {errors.type && <p className="text-destructive text-sm mt-1">{errors.type}</p>}
            </div>

            {/* Subject */}
            <div>
              <label className="label-academic">Subject *</label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={`input-academic ${errors.subject ? 'border-destructive' : ''}`}
              >
                <option value="">Select Subject</option>
                {subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
              {errors.subject && <p className="text-destructive text-sm mt-1">{errors.subject}</p>}
            </div>

            {/* Conditional Fields */}
            {formData.type === 'lab' && (
              <div>
                <label className="label-academic">Lab Name *</label>
                <input
                  type="text"
                  name="labName"
                  value={formData.labName}
                  onChange={handleChange}
                  className={`input-academic ${errors.labName ? 'border-destructive' : ''}`}
                  placeholder="Enter lab name"
                />
                {errors.labName && <p className="text-destructive text-sm mt-1">{errors.labName}</p>}
              </div>
            )}

            {formData.type === 'class' && (
              <div>
                <label className="label-academic">Class Description *</label>
                <input
                  type="text"
                  name="className"
                  value={formData.className}
                  onChange={handleChange}
                  className={`input-academic ${errors.className ? 'border-destructive' : ''}`}
                  placeholder="Enter subject/topic description"
                />
                {errors.className && <p className="text-destructive text-sm mt-1">{errors.className}</p>}
              </div>
            )}

            {/* Branch */}
            <div>
              <label className="label-academic">Branch *</label>
              <select
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className={`input-academic ${errors.branch ? 'border-destructive' : ''}`}
              >
                <option value="">Select Branch</option>
                {branches.map(branch => (
                  <option key={branch} value={branch}>{branch}</option>
                ))}
              </select>
              {errors.branch && <p className="text-destructive text-sm mt-1">{errors.branch}</p>}
            </div>

            {/* Difficulty */}
            <div>
              <label className="label-academic">Difficulty Level *</label>
              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
                className={`input-academic ${errors.difficulty ? 'border-destructive' : ''}`}
              >
                <option value="">Select Difficulty</option>
                {difficulties.map(difficulty => (
                  <option key={difficulty} value={difficulty}>{difficulty}</option>
                ))}
              </select>
              {errors.difficulty && <p className="text-destructive text-sm mt-1">{errors.difficulty}</p>}
            </div>

            {/* Duration */}
            <div>
              <label className="label-academic">Test Duration (minutes) *</label>
              <input
                type="number"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                min="1"
                className={`input-academic ${errors.duration ? 'border-destructive' : ''}`}
                placeholder="Enter duration in minutes"
              />
              {errors.duration && <p className="text-destructive text-sm mt-1">{errors.duration}</p>}
            </div>

            {/* Number of Questions */}
            <div>
              <label className="label-academic">Number of Questions *</label>
              <input
                type="number"
                name="questions"
                value={formData.questions}
                onChange={handleChange}
                min="1"
                className={`input-academic ${errors.questions ? 'border-destructive' : ''}`}
                placeholder="Enter number of questions"
              />
              {errors.questions && <p className="text-destructive text-sm mt-1">{errors.questions}</p>}
            </div>

            {/* Format */}
            <div>
              <label className="label-academic">Format *</label>
              <select
                name="format"
                value={formData.format}
                onChange={handleChange}
                className={`input-academic ${errors.format ? 'border-destructive' : ''}`}
              >
                <option value="">Select Format</option>
                {formats.map(format => (
                  <option key={format} value={format}>{format.toUpperCase()}</option>
                ))}
              </select>
              {errors.format && <p className="text-destructive text-sm mt-1">{errors.format}</p>}
            </div>

            {/* File Upload */}
            <div className="lg:col-span-2">
              <label className="label-academic">Upload Test File</label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground mb-2">Drop your test file here or click to browse</p>
                <input type="file" className="hidden" />
                <button type="button" className="btn-academic-secondary">Choose File</button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between pt-6 border-t border-border">
            <button
              type="button"
              onClick={() => navigate('/faculty-dashboard')}
              className="px-6 py-3 bg-background border-2 border-input text-muted-foreground rounded-lg hover:bg-muted hover:text-foreground hover:border-primary/50 transition-all duration-200 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-gradient-to-r from-success to-success/90 hover:from-success/90 hover:to-success text-white rounded-lg flex items-center space-x-2 transition-all duration-200 font-medium shadow-lg hover:shadow-xl disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{isSubmitting ? 'Creating...' : 'Create & Assign'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTest;
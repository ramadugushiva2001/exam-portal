import React, { useState } from 'react';
import { Send, FileText, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useToast } from '../hooks/use-toast';

const TestRequest: React.FC = () => {
  const { testRequests, addTestRequest } = useApp();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    subject: '',
    type: '',
    description: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.subject || !formData.type || !formData.description) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      addTestRequest(formData);
      
      toast({
        title: "Request Submitted!",
        description: "Your test request has been sent to administration.",
      });

      setFormData({ subject: '', type: '', description: '' });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-destructive" />;
      default:
        return <Clock className="w-4 h-4 text-warning" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-success/10 text-success';
      case 'rejected':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-warning/10 text-warning';
    }
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Test Request</h1>
        <p className="text-muted-foreground">Submit requests for new test approvals</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Request Form */}
        <div className="form-academic">
          <h3 className="text-xl font-semibold text-foreground mb-6">Submit New Request</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Subject */}
            <div className="relative">
              <label className="label-academic">Subject *</label>
              <div className="filter-container-sleek">
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                  className="input-academic"
                  required
                >
                  <option value="">Select Subject</option>
                  <option value="Arithmetic">Arithmetic</option>
                  <option value="Reasoning">Reasoning</option>
                  <option value="Verbal">Verbal</option>
                  <option value="Technical">Technical</option>
                  <option value="Coding">Coding</option>
                </select>
              </div>
            </div>

            {/* Test Type */}
            <div className="relative">
              <label className="label-academic">Test Type *</label>
              <div className="filter-container-sleek">
                <select
                  value={formData.type}
                  onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                  className="input-academic"
                  required
                >
                  <option value="">Select Test Type</option>
                  <option value="Assessment">Assessment</option>
                  <option value="Company-Specific">Company-Specific</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="label-academic">Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={8}
                className="input-academic resize-none min-h-[140px] rounded-lg border-2 border-border focus:border-primary p-4"
                placeholder="Provide detailed description of the test requirements, topics to be covered, duration, and any special instructions..."
                required
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-gradient-to-r from-success to-success/90 hover:from-success/90 hover:to-success text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 flex items-center space-x-2 disabled:opacity-50 shadow-lg hover:shadow-xl"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Submitting...' : 'Submit Request'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Request History */}
        <div className="space-y-6">
          <div className="card-academic p-6">
            <h3 className="text-xl font-semibold text-foreground mb-6">Request History</h3>
            
            <div className="space-y-4">
              {testRequests.length > 0 ? (
                testRequests.map((request) => (
                  <div key={request.id} className="border border-border rounded-lg p-4 hover:bg-muted/30 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium text-foreground">{request.subject}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(request.status)}
                        <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">{request.type}</p>
                    <p className="text-sm text-foreground mb-3">{request.description}</p>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Submitted: {request.createdAt}</span>
                      <span>ID: {request.id}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No requests submitted yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Guidelines */}
          <div className="card-academic p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Request Guidelines</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start space-x-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>Provide detailed test requirements and objectives</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>Include expected duration and difficulty level</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>Specify target student groups or sections</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>Allow 2-3 business days for approval</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestRequest;
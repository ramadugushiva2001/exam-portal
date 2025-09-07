import React from 'react';
import { X } from 'lucide-react';

interface EvaluationDetails {
  id: string;
  testTitle: string;
  studentName: string;
  rollNumber: string;
  questions: {
    id: string;
    content: string;
    maxMarks: number;
    marksAwarded: number;
    feedback?: string;
  }[];
  totalMarks: number;
  maxMarks: number;
}

interface ViewEvaluationModalProps {
  evaluation: EvaluationDetails;
  isOpen: boolean;
  onClose: () => void;
}

const ViewEvaluationModal: React.FC<ViewEvaluationModalProps> = ({ evaluation, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-input">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border bg-gradient-to-r from-primary/5 to-primary/10">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Evaluation Details</h2>
            <p className="text-muted-foreground">
              {evaluation.studentName} ({evaluation.rollNumber}) - {evaluation.testTitle}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Summary */}
          <div className="bg-background/50 rounded-xl p-6 border border-input">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Evaluation Summary</h3>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">
                  {evaluation.totalMarks}/{evaluation.maxMarks}
                </p>
                <p className="text-sm text-muted-foreground">
                  {((evaluation.totalMarks / evaluation.maxMarks) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>

          {/* Questions and Marks */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Question-wise Marks</h3>
            {evaluation.questions.map((question, index) => (
              <div key={question.id} className="bg-background/50 rounded-xl p-6 border border-input">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-2">
                      Question {index + 1}
                    </h4>
                    <p className="text-foreground leading-relaxed mb-3">
                      {question.content}
                    </p>
                  </div>
                  <div className="text-right ml-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-primary">
                        {question.marksAwarded}
                      </span>
                      <span className="text-muted-foreground">
                        / {question.maxMarks}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {((question.marksAwarded / question.maxMarks) * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>

                {question.feedback && (
                  <div className="bg-muted/50 rounded-lg p-4 border border-border">
                    <h5 className="font-medium text-foreground mb-2">Feedback:</h5>
                    <p className="text-foreground text-sm">{question.feedback}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Close Button */}
          <div className="flex justify-end pt-4 border-t border-border">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewEvaluationModal;
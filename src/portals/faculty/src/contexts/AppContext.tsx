import React, { createContext, useContext, useState } from 'react';

export interface Test {
  id: string;
  title: string;
  type: 'lab' | 'class';
  subject: string;
  difficulty: 'Basic' | 'Intermediate' | 'Advanced';
  labName?: string;
  className?: string;
  duration: number;
  questions: number;
  format: string;
  createdAt: string;
  assigned: boolean;
  assignedBy?: string;
}

export interface TestRequest {
  id: string;
  subject: string;
  type: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  batch: string;
  branch: string;
  section: string;
  year: string;
}

interface AppContextType {
  tests: Test[];
  testRequests: TestRequest[];
  students: Student[];
  addTest: (test: Omit<Test, 'id' | 'createdAt' | 'assigned'>) => void;
  updateTest: (id: string, test: Partial<Test>) => void;
  deleteTest: (id: string) => void;
  addTestRequest: (request: Omit<TestRequest, 'id' | 'createdAt' | 'status'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tests, setTests] = useState<Test[]>([
    {
      id: '1',
      title: 'Data Structures Fundamentals',
      type: 'class',
      subject: 'Technical',
      difficulty: 'Basic',
      className: 'Computer Science - Semester 3',
      duration: 60,
      questions: 20,
      format: 'pdf',
      createdAt: '2024-01-15',
      assigned: true
    },
    {
      id: '2',
      title: 'Database Lab Assessment',
      type: 'lab',
      subject: 'Coding',
      difficulty: 'Intermediate',
      labName: 'Database Management Lab',
      duration: 90,
      questions: 15,
      format: 'excel',
      createdAt: '2024-01-10',
      assigned: false
    }
  ]);

  const [testRequests, setTestRequests] = useState<TestRequest[]>([
    {
      id: '1',
      subject: 'Machine Learning',
      type: 'Class Specific',
      description: 'Need assessment for ML algorithms module',
      status: 'pending',
      createdAt: '2024-01-12'
    }
  ]);

  const [students] = useState<Student[]>([
    {
      id: '1',
      name: 'John Smith',
      rollNumber: 'CS2023001',
      batch: '2023-2027',
      branch: 'Computer Science',
      section: 'A',
      year: '2nd'
    },
    {
      id: '2',
      name: 'Emily Davis',
      rollNumber: 'CS2023002',
      batch: '2023-2027',
      branch: 'Computer Science',
      section: 'A',
      year: '2nd'
    }
  ]);

  const addTest = (testData: Omit<Test, 'id' | 'createdAt' | 'assigned'>) => {
    const newTest: Test = {
      ...testData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
      assigned: false
    };
    setTests(prev => [...prev, newTest]);
  };

  const updateTest = (id: string, updates: Partial<Test>) => {
    setTests(prev => prev.map(test => 
      test.id === id ? { ...test, ...updates } : test
    ));
  };

  const deleteTest = (id: string) => {
    setTests(prev => prev.filter(test => test.id !== id));
  };

  const addTestRequest = (requestData: Omit<TestRequest, 'id' | 'createdAt' | 'status'>) => {
    const newRequest: TestRequest = {
      ...requestData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
      status: 'pending'
    };
    setTestRequests(prev => [...prev, newRequest]);
  };

  return (
    <AppContext.Provider value={{
      tests,
      testRequests,
      students,
      addTest,
      updateTest,
      deleteTest,
      addTestRequest
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
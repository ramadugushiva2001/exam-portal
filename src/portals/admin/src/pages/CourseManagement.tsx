
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Clock, Wrench } from 'lucide-react';

const CourseManagement = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <GraduationCap className="h-8 w-8" />
          Course Management
        </h1>
        <Badge variant="outline" className="text-orange-600 border-orange-600">
          <Clock className="h-4 w-4 mr-1" />
          Upcoming Feature
        </Badge>
      </div>

      <Card className="border-dashed border-2 border-orange-200 bg-orange-50/30">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="rounded-full bg-orange-100 p-4 mb-4">
            <Wrench className="h-8 w-8 text-orange-600" />
          </div>
          <h2 className="text-2xl font-bold text-orange-800 mb-2">Course Management Coming Soon!</h2>
          <p className="text-orange-700 mb-4 max-w-md">
            We're working hard to bring you comprehensive course management capabilities. 
            This feature will include course creation, assignment, progress tracking, and more.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 max-w-2xl">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-orange-200">
              <h3 className="font-semibold text-orange-800 mb-2">📚 Course Creation</h3>
              <p className="text-sm text-orange-600">Create and customize courses with rich content</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-orange-200">
              <h3 className="font-semibold text-orange-800 mb-2">🎯 Assignment Tools</h3>
              <p className="text-sm text-orange-600">Assign courses to colleges and students</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-orange-200">
              <h3 className="font-semibold text-orange-800 mb-2">📊 Progress Tracking</h3>
              <p className="text-sm text-orange-600">Monitor student progress and performance</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-orange-200">
              <h3 className="font-semibold text-orange-800 mb-2">🏆 Certification</h3>
              <p className="text-sm text-orange-600">Issue certificates upon course completion</p>
            </div>
          </div>
          <p className="text-sm text-orange-600 mt-6">
            Expected release: Q2 2024
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default CourseManagement;

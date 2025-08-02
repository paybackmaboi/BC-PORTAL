import React from 'react';

const EnrollmentConfirmation = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">✅ Phase 4: Finalization</h2>
      
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="h-10 w-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Enrollment Complete!</h3>
        <p className="text-gray-600 mb-8">Congratulations! You have been successfully enrolled for the upcoming semester.</p>
        
        <div className="max-w-md mx-auto bg-gray-50 rounded-lg p-6 mb-8">
          <div className="text-left space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Student ID:</span>
              <span className="font-medium">STU-2024-00123</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Program:</span>
              <span className="font-medium">Computer Science</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Semester:</span>
              <span className="font-medium">Fall 2024</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Units:</span>
              <span className="font-medium">6 units</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
            Download Enrollment Form
          </button>
          <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">
            View Class Schedule
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnrollmentConfirmation;
import React from 'react';

const ApplicationForm = ({ currentUser, applications, uploadDocument, updateApplicationStatus }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">📋 Phase 1: Pre-Enrollment & Application</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Application Form */}
        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Form</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <div className="text-gray-900">{currentUser?.firstName} {currentUser?.lastName}</div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="text-gray-900">{currentUser?.email}</div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Program</label>
              <div className="text-gray-900">Computer Science</div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Application Status</label>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                Pending Review
              </span>
            </div>
          </div>
        </div>
        
        {/* Document Upload */}
        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Upload</h3>
          <div className="space-y-4">
            {['Birth Certificate', 'Transcript of Records', 'Good Moral Certificate'].map(doc => (
              <div key={doc} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center">
                  <svg className="h-5 w-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>{doc}</span>
                </div>
                <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
                  Upload
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-6 pt-4 border-t">
            <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
              Submit Application
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationForm;
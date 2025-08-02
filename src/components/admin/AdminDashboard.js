import React, { useState } from 'react';
import StudentManagement from './StudentManagement';
import CourseManagement from './CourseManagement';
import EnrollmentManagement from './EnrollmentManagement';
import PaymentVerification from './PaymentVerification';

const AdminDashboard = ({ 
  currentUser, 
  applications, 
  subjects, 
  enrollments, 
  payments,
  updateApplicationStatus 
}) => {
  const [activeTab, setActiveTab] = useState('students');
  
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">Manage students, courses, and enrollments</p>
      </div>
      
      {/* Admin Navigation */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'students', title: '👥 Students', description: 'Manage student accounts' },
            { id: 'courses', title: '📚 Courses', description: 'Manage course offerings' },
            { id: 'enrollments', title: '📋 Enrollments', description: 'Manage all enrollments' },
            { id: 'payments', title: '💰 Payments', description: 'Verify student payments' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[150px] p-4 rounded-xl border-2 transition-all ${
                activeTab === tab.id
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-semibold text-gray-900">{tab.title}</div>
              <div className="text-sm text-gray-600 mt-1">{tab.description}</div>
            </button>
          ))}
        </div>
      </div>
      
      {/* Admin Content */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        {activeTab === 'students' && (
          <StudentManagement 
            applications={applications} 
            updateApplicationStatus={updateApplicationStatus} 
          />
        )}
        
        {activeTab === 'courses' && (
          <CourseManagement subjects={subjects} />
        )}
        
        {activeTab === 'enrollments' && (
          <EnrollmentManagement enrollments={enrollments} />
        )}
        
        {activeTab === 'payments' && (
          <PaymentVerification payments={payments} />
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
import React, { useState } from 'react';
import ApplicationForm from './ApplicationForm';
import CourseSelection from './CourseSelection';
import FeeAssessment from './FeeAssessment';
import PaymentProcessing from './PaymentProcessing';
import EnrollmentConfirmation from './EnrollmentConfirmation';

const StudentDashboard = ({ 
  currentUser, 
  applications, 
  subjects, 
  enrollments, 
  payments,
  uploadDocument, 
  updateApplicationStatus, 
  selectSubject, 
  calculateFees,
  processPayment
}) => {
  const [activePhase, setActivePhase] = useState('phase1');
  
  return (
    <div>
      {/* Phase Navigation */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'phase1', title: '📋 Pre-Enrollment', description: 'Application & Documents' },
            { id: 'phase2', title: '📚 Academic Advising', description: 'Subject Selection & Approval' },
            { id: 'phase3', title: '💳 Payment', description: 'Fee Assessment & Payment' },
            { id: 'phase4', title: '✅ Finalization', description: 'Review & Enrollment' }
          ].map(phase => (
            <button
              key={phase.id}
              onClick={() => setActivePhase(phase.id)}
              className={`flex-1 min-w-[200px] p-4 rounded-xl border-2 transition-all ${
                activePhase === phase.id
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-semibold text-gray-900">{phase.title}</div>
              <div className="text-sm text-gray-600 mt-1">{phase.description}</div>
            </button>
          ))}
        </div>
      </div>
      
      {/* Phase 1: Pre-Enrollment */}
      {activePhase === 'phase1' && (
        <ApplicationForm 
          currentUser={currentUser} 
          applications={applications} 
          uploadDocument={uploadDocument} 
          updateApplicationStatus={updateApplicationStatus} 
        />
      )}
      
      {/* Phase 2: Academic Advising */}
      {activePhase === 'phase2' && (
        <CourseSelection 
          subjects={subjects} 
          enrollments={enrollments} 
          currentUser={currentUser} 
          selectSubject={selectSubject} 
          calculateFees={calculateFees}
        />
      )}
      
      {/* Phase 3: Payment */}
      {activePhase === 'phase3' && (
        <PaymentProcessing 
          payments={payments} 
          processPayment={processPayment} 
          currentUser={currentUser} 
        />
      )}
      
      {/* Phase 4: Finalization */}
      {activePhase === 'phase4' && (
        <EnrollmentConfirmation />
      )}
    </div>
  );
};

export default StudentDashboard;
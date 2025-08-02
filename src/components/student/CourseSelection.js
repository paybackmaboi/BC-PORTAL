import React, { useState } from 'react';

const CourseSelection = ({ subjects, enrollments, currentUser, selectSubject, calculateFees }) => {
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  
  const handleSubjectSelect = (subjectId) => {
    if (selectedSubjects.includes(subjectId)) {
      setSelectedSubjects(selectedSubjects.filter(id => id !== subjectId));
    } else {
      setSelectedSubjects([...selectedSubjects, subjectId]);
    }
  };
  
  const fees = calculateFees(selectedSubjects);
  
  return (
    <div className="bg-white rounded-xl shadow-sm border p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">📚 Phase 2: Academic Advising & Assessment</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Available Subjects */}
        <div className="lg:col-span-2 border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Subjects</h3>
          <div className="space-y-3">
            {subjects.filter(s => s.program === 'Computer Science' && s.year === 1).map(subject => (
              <div key={subject.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div>
                  <div className="font-medium text-gray-900">{subject.code} - {subject.name}</div>
                  <div className="text-sm text-gray-600">{subject.units} units</div>
                </div>
                <button 
                  onClick={() => handleSubjectSelect(subject.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedSubjects.includes(subject.id)
                      ? 'bg-green-600 text-white'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  {selectedSubjects.includes(subject.id) ? 'Selected' : 'Select'}
                </button>
              </div>
            ))}
          </div>
        </div>
        
        {/* Selected Subjects & Assessment */}
        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Selected Subjects</h3>
          <div className="space-y-3 mb-6">
            {selectedSubjects.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No subjects selected</p>
            ) : (
              selectedSubjects.map(subjectId => {
                const subject = subjects.find(s => s.id === subjectId);
                return (
                  <div key={subjectId} className="p-3 bg-blue-50 rounded-lg">
                    <div className="font-medium text-gray-900">{subject.code} - {subject.name}</div>
                    <div className="text-sm text-gray-600">{subject.units} units</div>
                  </div>
                );
              })
            )}
          </div>
          
          <div className="border-t pt-4">
            <h4 className="font-medium text-gray-900 mb-3">Fee Assessment</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Tuition Fee ({fees.tuitionFee / 150} units × $150)</span>
                <span>${fees.tuitionFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Miscellaneous Fees</span>
                <span>${fees.miscFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Other Fees</span>
                <span>${fees.otherFees.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold pt-2 border-t">
                <span>Total Amount</span>
                <span className="text-indigo-600">${fees.total.toFixed(2)}</span>
              </div>
            </div>
            
            <button className="w-full mt-6 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
              Submit for Approval
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseSelection;
import React from 'react';

const FeeAssessment = ({ selectedSubjects, calculateFees }) => {
  const fees = calculateFees(selectedSubjects);
  
  return (
    <div className="bg-white rounded-xl shadow-sm border p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">💰 Fee Assessment</h2>
      
      <div className="max-w-md mx-auto">
        <div className="space-y-4">
          <div className="flex justify-between py-2 border-b">
            <span className="font-medium">Tuition Fee</span>
            <span>${fees.tuitionFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2 border-b">
            <span className="font-medium">Miscellaneous Fees</span>
            <span>${fees.miscFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2 border-b">
            <span className="font-medium">Other Fees</span>
            <span>${fees.otherFees.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-3 border-t font-bold text-lg">
            <span>Total Amount Due</span>
            <span className="text-indigo-600">${fees.total.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="mt-8">
          <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeeAssessment;
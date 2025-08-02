import React, { useState } from 'react';

const PaymentProcessing = ({ payments, processPayment, currentUser }) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  
  const handlePayment = () => {
    if (selectedPaymentMethod) {
      // In a real app, this would process the payment
      alert(`Payment processed with ${selectedPaymentMethod}`);
    }
  };
  
  return (
    <div className="bg-white rounded-xl shadow-sm border p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">💳 Phase 3: Payment & Confirmation</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Fee Summary */}
        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fee Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Tuition Fee (6 units)</span>
              <span>$900.00</span>
            </div>
            <div className="flex justify-between">
              <span>Miscellaneous Fees</span>
              <span>$200.00</span>
            </div>
            <div className="flex justify-between">
              <span>Other Fees</span>
              <span>$100.00</span>
            </div>
            <div className="flex justify-between font-semibold pt-3 border-t">
              <span>Total Amount Due</span>
              <span className="text-lg text-indigo-600">$1,200.00</span>
            </div>
          </div>
        </div>
        
        {/* Payment Options */}
        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Options</h3>
          <div className="space-y-4">
            {['Credit/Debit Card', 'Bank Transfer', 'Cash Payment'].map((method, index) => (
              <div 
                key={index}
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedPaymentMethod === method 
                    ? 'border-indigo-500 bg-indigo-50' 
                    : 'hover:border-indigo-500'
                }`}
                onClick={() => setSelectedPaymentMethod(method)}
              >
                <div className="flex items-center">
                  <div className={`w-5 h-5 rounded-full border-2 mr-3 ${
                    selectedPaymentMethod === method 
                      ? 'border-indigo-500 bg-indigo-500' 
                      : 'border-gray-300'
                  }`}>
                    {selectedPaymentMethod === method && (
                      <div className="w-3 h-3 rounded-full bg-white mx-auto mt-0.5"></div>
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{method}</div>
                    <div className="text-sm text-gray-600">
                      {method === 'Credit/Debit Card' && 'Pay with Visa, Mastercard, etc.'}
                      {method === 'Bank Transfer' && 'Direct bank deposit'}
                      {method === 'Cash Payment' && 'Pay at cashier counter'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            <button 
              onClick={handlePayment}
              disabled={!selectedPaymentMethod}
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                selectedPaymentMethod
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentProcessing;
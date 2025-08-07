'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-hot-toast';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { processPayment } from '@/services/paymentService';
import { updatePaymentStatus } from '@/services/bookingService';

const PaymentPage = ({ params }) => {
  const { bookingId } = params;
  const searchParams = useSearchParams();
  const amount = searchParams.get('amount') || '0';
  
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  
  const handlePayment = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!cardNumber || !cardName || !expiryDate || !cvv) {
      toast.error('Please fill in all payment details');
      return;
    }
    
    setLoading(true);
    
    try {
      // In a production environment, we would use a secure payment processor
      // and would never send raw card details to our backend
      const cardDetails = {
        number: cardNumber.replace(/\s/g, ''),
        name: cardName,
        expiry: expiryDate,
        cvv
      };
      
      // For demo purposes, we'll simulate a delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Process payment through our API
      try {
        const paymentResult = await processPayment(bookingId, paymentMethod, cardDetails);
        
        // Update booking payment status
        await updatePaymentStatus(bookingId, 'completed', paymentResult.data.paymentId);
        
        toast.success('Payment processed successfully!');
        
        // Redirect to ticket page
        router.push(`/ticket/${bookingId}`);
      } catch (error) {
        // In a real app, we would handle different error types
        console.error('Payment processing error:', error);
        toast.error(error.message || 'Payment failed. Please try again.');
        setLoading(false);
      }
    } catch (err) {
      toast.error('Payment failed. Please try again.');
      setLoading(false);
    }
  };
  
  const formatCardNumber = (value) => {
    // Remove all non-digit characters
    const digits = value.replace(/\D/g, '');
    
    // Add space after every 4 digits
    const formatted = digits.replace(/(.{4})/g, '$1 ').trim();
    
    // Limit to 19 characters (16 digits + 3 spaces)
    return formatted.substring(0, 19);
  };
  
  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setCardNumber(formatted);
  };
  
  const formatExpiryDate = (value) => {
    // Remove all non-digit characters
    const digits = value.replace(/\D/g, '');
    
    // Format as MM/YY
    if (digits.length > 2) {
      return `${digits.substring(0, 2)}/${digits.substring(2, 4)}`;
    } else {
      return digits;
    }
  };
  
  const handleExpiryDateChange = (e) => {
    const formatted = formatExpiryDate(e.target.value);
    setExpiryDate(formatted);
  };
  
  return (
    <>
      <Navbar />
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <Link href={`/booking/${bookingId.replace('booking_', '')}`} className="text-primary-600 hover:underline">
              &larr; Back to Booking
            </Link>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="card">
              <div className="card-body">
                <h1 className="card-title text-2xl mb-6">Complete Your Payment</h1>
                
                <div className="mb-6 p-4 bg-gray-100 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Booking Reference:</span>
                    <span>{bookingId}</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-medium">Total Amount:</span>
                    <span className="font-bold text-lg">${parseFloat(amount).toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h2 className="font-medium mb-3">Select Payment Method</h2>
                  <div className="flex space-x-4">
                    <button 
                      className={`px-4 py-2 rounded-lg border ${paymentMethod === 'credit_card' ? 'border-primary-500 bg-primary-50' : 'border-gray-300'}`}
                      onClick={() => setPaymentMethod('credit_card')}
                    >
                      Credit Card
                    </button>
                    <button 
                      className={`px-4 py-2 rounded-lg border ${paymentMethod === 'paypal' ? 'border-primary-500 bg-primary-50' : 'border-gray-300'}`}
                      onClick={() => setPaymentMethod('paypal')}
                      disabled
                    >
                      PayPal (Coming Soon)
                    </button>
                  </div>
                </div>
                
                {paymentMethod === 'credit_card' && (
                  <form onSubmit={handlePayment} className="space-y-4">
                    <div>
                      <label htmlFor="cardNumber" className="label">Card Number</label>
                      <input
                        type="text"
                        id="cardNumber"
                        className="input"
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        maxLength="19"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="cardName" className="label">Cardholder Name</label>
                      <input
                        type="text"
                        id="cardName"
                        className="input"
                        placeholder="John Doe"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="expiryDate" className="label">Expiry Date</label>
                        <input
                          type="text"
                          id="expiryDate"
                          className="input"
                          placeholder="MM/YY"
                          value={expiryDate}
                          onChange={handleExpiryDateChange}
                          maxLength="5"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="cvv" className="label">CVV</label>
                        <input
                          type="text"
                          id="cvv"
                          className="input"
                          placeholder="123"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').substring(0, 3))}
                          maxLength="3"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <button 
                        type="submit" 
                        className="btn-primary w-full"
                        disabled={loading}
                      >
                        {loading ? 'Processing...' : `Pay $${parseFloat(amount).toFixed(2)}`}
                      </button>
                    </div>
                    
                    <div className="text-center text-sm text-gray-500 mt-4">
                      <p>This is a demo application. No real payment will be processed.</p>
                      <p>You can enter any valid-looking credit card information.</p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PaymentPage;
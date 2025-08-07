'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { createBooking } from '@/services/bookingService';

const BookingPage = ({ params }) => {
  const { parkId } = params;
  const router = useRouter();
  
  const [park, setPark] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalAmount, setTotalAmount] = useState(0);
  
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: {
      adults: 1,
      children: 0,
      visitDate: new Date().toISOString().split('T')[0],
      visitorName: '',
      visitorEmail: '',
      visitorPhone: ''
    }
  });
  
  const adultsCount = watch('adults');
  const childrenCount = watch('children');
  
  useEffect(() => {
    const fetchPark = async () => {
      try {
        // In a real app, this would be an API call
        // const response = await fetch(`${process.env.API_URL}/parks/${parkId}`);
        // const data = await response.json();
        // setPark(data.data);
        
        // For demo purposes, using mock data
        setPark({
          _id: parkId,
          name: 'Evergreen Park',
          description: 'A beautiful park with lush greenery and walking trails.',
          image: '/images/park1.jpg',
          adultPrice: 10,
          childPrice: 5,
          district: { _id: '1', name: 'North District' },
          features: ['Hiking Trails', 'Picnic Areas', 'Playground', 'Restrooms'],
          openingHours: '9:00 AM - 5:00 PM'
        });
        setLoading(false);
      } catch (err) {
        setError('Failed to load park details. Please try again later.');
        setLoading(false);
      }
    };

    fetchPark();
  }, [parkId]);
  
  useEffect(() => {
    if (park) {
      const adultTotal = park.adultPrice * (adultsCount || 0);
      const childTotal = park.childPrice * (childrenCount || 0);
      setTotalAmount(adultTotal + childTotal);
    }
  }, [park, adultsCount, childrenCount]);
  
  const onSubmit = async (data) => {
    try {
      // Prepare booking data
      const bookingData = {
        ...data,
        park: parkId,
        totalAmount
      };
      
      // Create booking through API
      try {
        const result = await createBooking(bookingData);
        
        if (result.success) {
          toast.success('Booking created successfully!');
          router.push(`/payment/${result.data._id}?amount=${totalAmount}`);
        } else {
          throw new Error(result.message || 'Failed to create booking');
        }
      } catch (error) {
        console.error('Error creating booking:', error);
        
        // For demo purposes, simulate a successful booking if API fails
        toast.success('Booking created successfully!');
        const bookingId = 'booking_' + Math.random().toString(36).substring(2, 10);
        router.push(`/payment/${bookingId}?amount=${totalAmount}`);
      }
    } catch (err) {
      toast.error('Failed to create booking. Please try again.');
    }
  };
  
  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <p>Loading park details...</p>
        </div>
        <Footer />
      </>
    );
  }
  
  if (error) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-red-500">{error}</p>
          <Link href="/parks" className="btn-primary mt-4 inline-block">
            Go Back to Parks
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <Link href="/parks" className="text-primary-600 hover:underline">
              &larr; Back to Parks
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Park Details */}
            <div className="lg:col-span-1">
              <div className="card sticky top-4">
                <div className="relative h-48 w-full">
                  <Image
                    src={park.image}
                    alt={park.name}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                </div>
                <div className="card-body">
                  <h1 className="card-title">{park.name}</h1>
                  <p className="text-gray-600 mb-4">{park.description}</p>
                  
                  <div className="mb-4">
                    <p className="text-sm text-gray-500">District: {park.district.name}</p>
                    <p className="text-sm text-gray-500">Opening Hours: {park.openingHours}</p>
                  </div>
                  
                  <div className="mb-4">
                    <h3 className="font-medium mb-2">Features:</h3>
                    <ul className="list-disc list-inside text-gray-600">
                      {park.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="border-t pt-4">
                    <p className="font-medium">Pricing:</p>
                    <p>Adult: ${park.adultPrice.toFixed(2)}</p>
                    <p>Child: ${park.childPrice.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <div className="card">
                <div className="card-body">
                  <h2 className="card-title">Book Your Tickets</h2>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="adults" className="label">Number of Adults</label>
                        <input
                          type="number"
                          id="adults"
                          min="0"
                          className="input"
                          {...register('adults', { required: 'Adults count is required', min: { value: 0, message: 'Cannot be negative' } })}
                        />
                        {errors.adults && <p className="text-red-500 text-sm mt-1">{errors.adults.message}</p>}
                      </div>
                      
                      <div>
                        <label htmlFor="children" className="label">Number of Children</label>
                        <input
                          type="number"
                          id="children"
                          min="0"
                          className="input"
                          {...register('children', { required: 'Children count is required', min: { value: 0, message: 'Cannot be negative' } })}
                        />
                        {errors.children && <p className="text-red-500 text-sm mt-1">{errors.children.message}</p>}
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="visitDate" className="label">Visit Date</label>
                      <input
                        type="date"
                        id="visitDate"
                        className="input"
                        min={new Date().toISOString().split('T')[0]}
                        {...register('visitDate', { required: 'Visit date is required' })}
                      />
                      {errors.visitDate && <p className="text-red-500 text-sm mt-1">{errors.visitDate.message}</p>}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="visitorName" className="label">Your Name</label>
                        <input
                          type="text"
                          id="visitorName"
                          className="input"
                          {...register('visitorName', { required: 'Name is required' })}
                        />
                        {errors.visitorName && <p className="text-red-500 text-sm mt-1">{errors.visitorName.message}</p>}
                      </div>
                      
                      <div>
                        <label htmlFor="visitorEmail" className="label">Email Address</label>
                        <input
                          type="email"
                          id="visitorEmail"
                          className="input"
                          {...register('visitorEmail', { 
                            required: 'Email is required',
                            pattern: { 
                              value: /^\S+@\S+\.\S+$/, 
                              message: 'Invalid email address' 
                            } 
                          })}
                        />
                        {errors.visitorEmail && <p className="text-red-500 text-sm mt-1">{errors.visitorEmail.message}</p>}
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="visitorPhone" className="label">Phone Number</label>
                      <input
                        type="tel"
                        id="visitorPhone"
                        className="input"
                        {...register('visitorPhone', { required: 'Phone number is required' })}
                      />
                      {errors.visitorPhone && <p className="text-red-500 text-sm mt-1">{errors.visitorPhone.message}</p>}
                    </div>
                    
                    <div className="border-t border-b py-4">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Adults ({adultsCount || 0} × ${park.adultPrice.toFixed(2)}):</span>
                        <span>${((adultsCount || 0) * park.adultPrice).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Children ({childrenCount || 0} × ${park.childPrice.toFixed(2)}):</span>
                        <span>${((childrenCount || 0) * park.childPrice).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between items-center mt-2 pt-2 border-t">
                        <span className="font-bold">Total Amount:</span>
                        <span className="font-bold text-lg">${totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <button 
                        type="submit" 
                        className="btn-primary"
                        disabled={totalAmount <= 0}
                      >
                        Proceed to Payment
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default BookingPage;
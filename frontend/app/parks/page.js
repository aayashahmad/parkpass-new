'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const ParksPage = () => {
  const searchParams = useSearchParams();
  const districtId = searchParams.get('district');
  
  const [parks, setParks] = useState([]);
  const [district, setDistrict] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchParks = async () => {
      if (!districtId) {
        setError('No district selected. Please go back and select a district.');
        setLoading(false);
        return;
      }

      try {
        // In a real app, these would be API calls
        // const districtResponse = await fetch(`${process.env.API_URL}/districts/${districtId}`);
        // const districtData = await districtResponse.json();
        // setDistrict(districtData.data);
        
        // const parksResponse = await fetch(`${process.env.API_URL}/districts/${districtId}/parks`);
        // const parksData = await parksResponse.json();
        // setParks(parksData.data);
        
        // For demo purposes, using mock data
        const mockDistricts = {
          '1': { _id: '1', name: 'North District', image: '/images/district1.jpg' },
          '2': { _id: '2', name: 'South District', image: '/images/district2.jpg' },
          '3': { _id: '3', name: 'East District', image: '/images/district3.jpg' },
          '4': { _id: '4', name: 'West District', image: '/images/district4.jpg' },
          '5': { _id: '5', name: 'Central District', image: '/images/district5.jpg' },
        };
        
        setDistrict(mockDistricts[districtId]);
        
        const mockParks = [
          { 
            _id: '101', 
            name: 'Evergreen Park', 
            description: 'A beautiful park with lush greenery and walking trails.',
            image: '/images/park1.jpg',
            adultPrice: 10,
            childPrice: 5,
            district: districtId
          },
          { 
            _id: '102', 
            name: 'Riverside Gardens', 
            description: 'Scenic park located along the river with picnic areas.',
            image: '/images/park2.jpg',
            adultPrice: 12,
            childPrice: 6,
            district: districtId
          },
          { 
            _id: '103', 
            name: 'Mountain View Park', 
            description: 'Park with stunning mountain views and hiking trails.',
            image: '/images/park3.jpg',
            adultPrice: 15,
            childPrice: 7.50,
            district: districtId
          },
        ];
        
        setParks(mockParks);
        setLoading(false);
      } catch (err) {
        setError('Failed to load parks. Please try again later.');
        setLoading(false);
      }
    };

    fetchParks();
  }, [districtId]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <p>Loading parks...</p>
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
          <Link href="/" className="btn-primary mt-4 inline-block">
            Go Back to Home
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
            <Link href="/" className="text-primary-600 hover:underline">
              &larr; Back to Home
            </Link>
          </div>
          
          <h1 className="text-3xl font-heading font-bold mb-2">
            Parks in {district?.name}
          </h1>
          <p className="text-gray-600 mb-8">
            Select a park to book your tickets
          </p>
          
          {parks.length === 0 ? (
            <div className="text-center py-8">
              <p>No parks found in this district.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {parks.map((park) => (
                <div key={park._id} className="card hover:shadow-lg transition-shadow duration-300">
                  <div className="relative h-48 w-full">
                    <Image
                      src={park.image}
                      alt={park.name}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                  </div>
                  <div className="card-body">
                    <h2 className="card-title">{park.name}</h2>
                    <p className="text-gray-600 mb-4">{park.description}</p>
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <p className="text-sm text-gray-500">Adult: ${park.adultPrice.toFixed(2)}</p>
                        <p className="text-sm text-gray-500">Child: ${park.childPrice.toFixed(2)}</p>
                      </div>
                      <Link 
                        href={`/booking/${park._id}`} 
                        className="btn-primary"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ParksPage;
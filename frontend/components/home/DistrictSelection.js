'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

const DistrictSelection = () => {
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchDistricts = async () => {
      try {
        // In a real app, this would be an API call
        // const response = await fetch(`${process.env.API_URL}/districts`);
        // const data = await response.json();
        // setDistricts(data.data);
        
        // For demo purposes, using mock data
        setDistricts([
          { _id: '1', name: 'North District', image: '/images/district1.jpg', description: 'Beautiful parks in the north area.' },
          { _id: '2', name: 'South District', image: '/images/district2.jpg', description: 'Scenic parks in the south region.' },
          { _id: '3', name: 'East District', image: '/images/district3.jpg', description: 'Explore the eastern wilderness.' },
          { _id: '4', name: 'West District', image: '/images/district4.jpg', description: 'Discover western natural reserves.' },
          { _id: '5', name: 'Central District', image: '/images/district5.jpg', description: 'Parks in the heart of the city.' },
        ]);
        setLoading(false);
      } catch (err) {
        setError('Failed to load districts. Please try again later.');
        setLoading(false);
      }
    };

    fetchDistricts();
  }, []);

  const handleDistrictChange = (e) => {
    setSelectedDistrict(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedDistrict) {
      router.push(`/parks?district=${selectedDistrict}`);
    }
  };

  if (loading) {
    return (
      <section id="district-selection" className="py-12">
        <div className="container mx-auto px-4 text-center">
          <p>Loading districts...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="district-selection" className="py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-red-500">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="district-selection" className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-heading font-bold text-center mb-8">Select Your District</h2>
        
        {/* Dropdown for mobile */}
        <div className="md:hidden mb-8">
          <form onSubmit={handleSubmit} className="flex flex-col items-center">
            <select
              value={selectedDistrict}
              onChange={handleDistrictChange}
              className="block w-full max-w-md px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 mb-4"
            >
              <option value="">Select a district</option>
              {districts.map((district) => (
                <option key={district._id} value={district._id}>
                  {district.name}
                </option>
              ))}
            </select>
            <button 
              type="submit" 
              className="btn-primary"
              disabled={!selectedDistrict}
            >
              View Parks
            </button>
          </form>
        </div>
        
        {/* Cards for desktop */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {districts.map((district) => (
            <Link 
              key={district._id} 
              href={`/parks?district=${district._id}`}
              className="card group hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={district.image}
                  alt={district.name}
                  fill
                  className="object-cover rounded-t-lg"
                />
              </div>
              <div className="card-body">
                <h3 className="card-title group-hover:text-primary-600 transition-colors duration-300">{district.name}</h3>
                <p className="text-gray-600 mb-4">{district.description}</p>
                <div className="flex justify-end">
                  <span className="text-primary-600 font-medium group-hover:underline">View Parks</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DistrictSelection;
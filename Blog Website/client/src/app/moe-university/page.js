// app/universities/page.js
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from "next/image";
import Link from "next/link";
import LoadingSpinner from '@/components/LoadingSpinner/Index';
import { moe } from '@/data/universities';

export default function UniversitiesPage() {
  const searchParams = useSearchParams();
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const searchTerm = searchParams.get('search') || '';
    
    const fetchData = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/moe?search=${encodeURIComponent(searchTerm)}`
        );
        const data = await res.json();
        setUniversities(data);
      } catch (error) {
        console.error('Error fetching universities:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [searchParams]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      
      <div className="relative">
        <input
          type="text"
          placeholder="Search universities by name, city or major..."
          defaultValue={searchParams.get('search') || ''}
          onChange={(e) => {
            const params = new URLSearchParams(searchParams);
            params.set('search', e.target.value);
            window.history.replaceState(null, '', `?${params.toString()}`);
          }}
          className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
        {universities.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            No universities found matching your search criteria
          </div>
        ) : (
          universities.map((uni) => (
            <Link 
              key={uni.University}
              href={`/moe-university/${uni.University.toLowerCase().replace(/ /g, '-')}`}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              {/* Fixed-size logo container */}
              <div className="relative h-48 w-full bg-gray-50 flex items-center justify-center p-6">
                <Image
                  src={uni.image || '/placeholder-university.jpg'}
                  alt={uni.University}
                  width={160}
                  height={160}
                  className="object-contain h-40 w-40"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain'
                  }}
                />
              </div>

              <div className="p-6 flex-1">
                <h3 className="text-xl font-bold text-gray-900 truncate">
                  {uni.University}
                </h3>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-gray-600 text-sm">
                    {uni.Location}
                  </span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    QS {uni.QS_World_Ranking_2025 || 'N/A'}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {uni.Core_Majors.slice(0, 3).map((major) => (
                    <span 
                      key={major}
                      className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700"
                    >
                      {major}
                    </span>
                  ))}
                  {uni.Core_Majors.length > 3 && (
                    <span className="px-3 py-1 text-gray-500 text-sm">
                      +{uni.Core_Majors.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
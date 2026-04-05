'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import useAuthStore from '@/store/authStore';
import { UserCircleIcon } from '@heroicons/react/24/outline';
import { moe, non_moe } from '@/data/universities';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMbbsOpen, setIsMbbsOpen] = useState(false);
  const [isMobileMbbsOpen, setIsMobileMbbsOpen] = useState(false);
  const { user } = useAuthStore();
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsMbbsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image
                src="/exodus.png"
                alt="Exodus International Logo"
                width={160}
                height={60}
                className="cursor-pointer"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {user && user.role === "admin" && (
              <Link
                href="/admin/blogs"
                className="text-gray-700 hover:text-green-600 font-medium"
              >
                Blog Actions
              </Link>
            )}
            
            {/* MBBS in China Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button 
                className="text-gray-700 hover:text-green-600 font-medium focus:outline-none transition-colors duration-200 relative group"
                onMouseEnter={() => setIsMbbsOpen(true)}
              >
                MBBS in China
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </button>
              
              {isMbbsOpen && (
                <div 
                  className="absolute left-0  mt-4 w-[620px] rounded-xl shadow-xl bg-white ring-1 ring-gray-200 p-6 z-10 animate-fadeIn"
                  onMouseLeave={() => setIsMbbsOpen(false)}
                >
                  <div className="flex gap-8">
                    {/* MOE Listed Section */}
                    <div className="flex-1">
                      <Link 
                        href="/moe-university" 
                        className="block text-xl font-bold text-green-600 hover:text-green-800 mb-4 pb-3 border-b border-gray-200 transition-colors group"
                      >
                        MOE Listed Universities
                        <span className="block w-10 h-0.5 bg-green-600 mt-1 transform group-hover:w-full transition-all duration-300"></span>
                      </Link>
                      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        {moe.map((uni, index) => (
                          <Link 
                            key={index}
                            href={`/moe-university/${uni.University.toLowerCase().replace(/ /g, '-')}`}
                            className="block text-gray-700 hover:text-green-600 hover:bg-green-50 px-4 py-3 rounded-lg transition-all duration-200 flex items-start group-item"
                          >
                            <span className="flex items-center">
                              <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-1.5 flex-shrink-0"></span>
                              <span className="flex-1">{uni.University}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    
                    {/* Divider */}
                    <div className="w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent my-2"></div>
                    
                    {/* Non-MOE Listed Section */}
                    <div className="flex-1">
                      <Link 
                        href="/non-moe-university" 
                        className="block text-xl font-bold text-green-600 hover:text-green-800 mb-4 pb-3 border-b border-gray-200 transition-colors group"
                      >
                        Non-MOE Listed
                        <span className="block w-10 h-0.5 bg-yellow-500 mt-1 transform group-hover:w-full transition-all duration-300"></span>
                      </Link>
                      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        {non_moe.map((uni, index) => (
                          <Link 
                            key={index}
                             href={`/non-moe-university/${uni.University.toLowerCase().replace(/ /g, '-')}`}
                            className="block text-gray-700 hover:text-green-600 hover:bg-green-50 px-4 py-3 rounded-lg transition-all duration-200 flex items-start group-item"
                          >
                            <span className="flex items-center">
                              <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3 mt-1.5 flex-shrink-0"></span>
                              <span className="flex-1">{uni.University}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <Link href="/Universities" className="text-gray-700 hover:text-green-600 font-medium">
              Universities
            </Link>
            <Link href="/About" className="text-gray-700 hover:text-green-600 font-medium">
              About
            </Link>
            <Link href="/Blogs" className="text-gray-700 hover:text-green-600 font-medium">
              Blogs
            </Link>

            {user ? (
              <div className="flex items-center space-x-4 ml-4">
                <Link
                  href="/profile"
                  className="p-2 text-gray-600 hover:text-green-600 transition-colors"
                  aria-label="Profile"
                >
                  <UserCircleIcon className="h-6 w-6" />
                </Link>
              </div>
            ) : (
              <div className="flex space-x-4 ml-4">
                <Link href="/Login" className="px-4 py-2 text-gray-700 hover:text-green-600 font-medium">
                  Login
                </Link>
                <Link 
                  href="/SignUp" 
                  className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
            >
              <svg className={`${isOpen ? 'hidden' : 'block'} h-6 w-6`} stroke="currentColor" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg className={`${isOpen ? 'block' : 'hidden'} h-6 w-6`} stroke="currentColor" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`${isOpen ? 'block' : 'hidden'} md:hidden pb-4`}>
          <div className="pt-4 space-y-2">
            {user && user.role === "admin" && (
              <Link href="/admin/blogs" className="block px-3 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium">
                Blog Actions
              </Link>
            )}
            
            {/* MBBS in China Mobile Dropdown */}
            <div className="px-3 py-2">
              <button 
                onClick={() => setIsMobileMbbsOpen(!isMobileMbbsOpen)}
                className="w-full flex justify-between items-center text-gray-700"
              >
                <span className="font-medium">MBBS in China</span>
                <svg 
                  className={`${isMobileMbbsOpen ? 'transform rotate-180' : ''} w-6 h-6 text-gray-500`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              
              {isMobileMbbsOpen && (
                <div className="mt-2 pl-2 space-y-6 py-3 bg-white rounded-lg shadow-inner p-4">
                  {/* MOE Listed */}
                  <div className="border-l-4 border-green-500 pl-4">
                    <Link href="/moe-university" className="block font-bold text-green-600 mb-3 text-lg">
                      MOE Listed
                    </Link>
                    <div className="space-y-3 pl-1">
                      {moe.map((uni, index) => (
                        <Link 
                          key={index}
                            href={`/moe-university/${uni.University.toLowerCase().replace(/ /g, '-')}`}
                          className="block text-gray-700 py-2.5 px-4 rounded-lg hover:bg-green-50 hover:text-green-600 border border-gray-100"
                        >
                          {uni.University}
                        </Link>
                      ))}
                    </div>
                  </div>
                  
                  {/* Horizontal Divider */}
                  <div className="border-t border-gray-200 my-4"></div>
                  
                  {/* Non-MOE Listed */}
                  <div className="border-l-4 border-yellow-400 pl-4">
                    <Link href="/non-moe-university" className="block font-bold text-green-600 mb-3 text-lg">
                      Non-MOE Listed
                    </Link>
                    <div className="space-y-3 pl-1">
                      {non_moe.map((uni, index) => (
                        <Link 
                          key={index}
                          href={`/non-moe-university/${uni.University.toLowerCase().replace(/ /g, '-')}`}
                          className="block text-gray-700 py-2.5 px-4 rounded-lg hover:bg-green-50 hover:text-green-600 border border-gray-100"
                        >
                          {uni.University}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <Link href="/Universities" className="block px-3 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium">
              Universities
            </Link>
            <Link href="/About" className="block px-3 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium">
              About
            </Link>
            <Link href="/Blogs" className="block px-3 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium">
              Blogs
            </Link>

            {user ? (
              <div className="pt-2 space-y-2">
                <Link
                  href="/profile"
                  className="flex items-center px-3 py-3 text-gray-700 hover:bg-gray-100 rounded-lg"
                >
                  <UserCircleIcon className="h-5 w-5 mr-2" />
                  <span className="font-medium">Profile</span>
                </Link>
              </div>
            ) : (
              <div className="pt-2 space-y-3">
                <Link href="/Login" className="block px-3 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium">
                  Login
                </Link>
                <Link 
                  href="/SignUp" 
                  className="block px-3 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 text-center font-medium"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Custom scrollbar style */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .group-item:hover .flex span:first-child {
          transform: scale(1.2);
        }
      `}</style>
    </header>
  );
}
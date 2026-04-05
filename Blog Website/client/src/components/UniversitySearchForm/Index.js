'use client';

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SearchForm({ initialValue }) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState(initialValue);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchTerm) {
        router.push(`/Universities?search=${encodeURIComponent(searchTerm)}`);
      } else {
        router.push('/Universities');
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm, router]);

  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search universities by name, city or major..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
      />
    </div>
  );
}
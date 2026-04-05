// app/Universities/[id]/page.js
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import LoadingSpinner from "@/components/LoadingSpinner/Index";

export default function UniversityPage() {
  const { id } = useParams();
  const [university, setUniversity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUniversity = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/university?id=${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch university data");
        }

        const data = await response.json();
        setUniversity(data);
        setError(null);
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUniversity();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center text-red-500">
        Error: {error}
      </div>
    );
  }

  if (!university) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center text-gray-500">
        University not found
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-white rounded-xl shadow-lg">
        {/* University Header */}
        <div className="flex flex-col md:flex-row items-start gap-8 p-8 border-b border-gray-100">
          <div className="relative w-full md:w-48 h-48 flex-shrink-0 bg-gray-50 rounded-xl flex items-center justify-center p-4">
            <Image
              src={university.image || "/placeholder-university.jpg"}
              alt={university.University}
              width={160}
              height={160}
              className="object-contain rounded-lg"
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
            />
          </div>

          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">
              {university.University}
            </h1>
            <p className="text-xl text-gray-600 mt-2">{university.Location}</p>
          </div>

          <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-lg self-start md:self-auto">
            QS {university.QS_World_Ranking_2025 || "N/A"}
          </span>
        </div>

        {/* University Details */}
        <div className="p-8">
          <div className="University_Description">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h6 className="font-light mb-2">{university.Description}</h6>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold">Fees Information</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-medium mb-2">Tuition Fees (RMB/year)</h3>
                <p>
                  Undergraduate:{" "}
                  {university.Tuition_Fee_Range_RMB_per_year.Undergraduate}
                </p>
                <p className="mt-1">
                  Postgraduate:{" "}
                  {university.Tuition_Fee_Range_RMB_per_year.Postgraduate}
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-medium mb-2">Hostel Fees</h3>
                <p>{university.Hostel_Fee_RMB_per_year} RMB/year</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">Core Majors</h2>
              <div className="flex flex-wrap gap-2">
                {university.Core_Majors.map((major) => (
                  <span
                    key={major}
                    className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm"
                  >
                    {major}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {university.Note && (
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Special Notes</h3>
              <p className="text-gray-600">{university.Note}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

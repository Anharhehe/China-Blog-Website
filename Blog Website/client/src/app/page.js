"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import {
  AcademicCapIcon,
  GlobeAltIcon,
  CurrencyYenIcon,
  BookOpenIcon,
  UserGroupIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { universities } from "@/data/data";

export default function Home() {
  const [selectedCity, setSelectedCity] = useState("All");
  const [popularMajors, setPopularMajors] = useState([]);
  const [isClient, setIsClient] = useState(false);

  const filteredUniversities = useMemo(() => {
    return selectedCity === "All" 
      ? universities 
      : universities.filter(uni => uni.City === selectedCity);
  }, [selectedCity]);

  const cities = useMemo(
    () => [...new Set(universities.map((uni) => uni.City))],
    []
  );

  const stats = useMemo(() => {
    const totalCities = new Set(filteredUniversities.map((uni) => uni.City)).size;
    const totalTuition = filteredUniversities.reduce((acc, uni) => {
      const ugFee = parseInt(
        uni.Tuition_Fee_Range_RMB_per_year.Undergraduate.replace(/[^0-9]/g, "")
      );
      return acc + (isNaN(ugFee) ? 0 : ugFee);
    }, 0);
    const avgTuition = totalTuition / filteredUniversities.length || 0;
    const topRanked = filteredUniversities.filter(
      (uni) =>
        uni.QS_World_Ranking_2025 &&
        parseInt(uni.QS_World_Ranking_2025.replace(/\D/g, "")) <= 50
    ).length;

    return { totalCities, avgTuition, topRanked };
  }, [filteredUniversities]);

  useEffect(() => {
    setIsClient(true);
    const allMajors = filteredUniversities.flatMap((uni) => uni.Core_Majors);
    const shuffled = [...new Set(allMajors)].sort(() => 0.5 - Math.random());
    setPopularMajors(shuffled.slice(0, 6));
  }, [filteredUniversities]);

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="relative bg-[#0a192f] text-white py-24 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Study at China’s Premier Universities
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Discover 1500+ programs across top-ranked institutions with comprehensive admission support
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-12">
              <div className="relative w-full md:w-96">
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full px-6 py-3 rounded-lg bg-white/20 border border-white/30 appearance-none focus:outline-none focus:ring-2 text-white"
                >
                  <option value="All" className="bg-[#112240]">All Cities</option>
                  {cities.map((city) => (
                    <option 
                      key={city} 
                      value={city}
                      className="bg-[#112240] text-white"
                    >
                      {city}
                    </option>
                  ))}
                </select>
                <GlobeAltIcon className="h-5 w-5 absolute right-4 top-4 text-white" />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                <div className="text-2xl font-bold mb-1">
                  {filteredUniversities.length}+
                </div>
                <div className="text-sm">Institutions</div>
              </div>
              <div className="p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                <div className="text-2xl font-bold mb-1">{stats.totalCities}+</div>
                <div className="text-sm">Cities</div>
              </div>
              <div className="p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                <div className="text-2xl font-bold mb-1">
                  ¥{Math.round(stats.avgTuition / 100000)}k
                </div>
                <div className="text-sm">Avg. Tuition</div>
              </div>
              <div className="p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                <div className="text-2xl font-bold mb-1">{stats.topRanked}</div>
                <div className="text-sm">Top 50 QS</div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Programs */}
        <section className="py-16 bg-white px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 flex items-center">
              <BookOpenIcon className="h-8 w-8 mr-2 text-emerald-600" />
              Popular Study Programs
            </h2>

            {isClient && (
              <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
                {popularMajors.map((major, i) => (
                  <div
                    key={i}
                    className="p-4 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors"
                  >
                    <div className="text-center">
                      <div className="text-emerald-600 font-semibold mb-2">
                        {major}
                      </div>
                      <div className="text-sm text-gray-600">
                        {
                          filteredUniversities.filter((uni) =>
                            uni.Core_Majors.includes(major)
                          ).length
                        }
                        + Universities
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* University Grid */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold flex items-center">
                <AcademicCapIcon className="h-8 w-8 mr-2 text-emerald-600" />
                Featured Universities
              </h2>
              <Link
                href="/Universities"
                className="flex items-center text-emerald-600 hover:text-emerald-800"
              >
                View All <ChevronRightIcon className="h-4 w-4 ml-1" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredUniversities.slice(0, 6).map((uni, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 group"
                >
                  <div className="relative h-48 rounded-t-xl overflow-hidden">
                    <Image
                      src={uni.image}
                      alt={uni.University}
                      fill
                      className="object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60">
                      <h3 className="text-white text-xl font-bold">
                        {uni.University}
                      </h3>
                      <p className="text-white/80 text-sm">{uni.Location}</p>
                    </div>
                    <span className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-medium">
                      QS {uni.QS_World_Ranking_2025 || "N/A"}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-lg font-semibold flex items-center">
                          <CurrencyYenIcon className="h-5 w-5 mr-2 text-emerald-600" />
                          {uni.Tuition_Fee_Range_RMB_per_year.Undergraduate}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          Hostel: {uni.Hostel_Fee_RMB_per_year}
                        </p>
                      </div>
                      <UserGroupIcon className="h-6 w-6 text-gray-400" />
                    </div>

                    <p className="text-sm text-gray-600 italic mb-4 line-clamp-3">
                      {uni.Note}
                    </p>

                    <Link
                      href={`/Universities/${uni.University
                        .toLowerCase()
                        .replace(/ /g, "-")}`}
                      className="flex items-center text-emerald-600 hover:text-emerald-800 font-medium"
                    >
                      View Details
                      <ChevronRightIcon className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-[#112240] px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <ChartBarIcon className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <div className="text-3xl text-white font-bold mb-2">92%</div>
                <div className="text-gray-300">Admission Success Rate</div>
              </div>
              <div className="text-center p-6">
                <ChatBubbleLeftRightIcon className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <div className="text-3xl text-white font-bold mb-2">24/7</div>
                <div className="text-gray-300">Student Support</div>
              </div>
              <div className="text-center p-6">
                <AcademicCapIcon className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <div className="text-3xl text-white font-bold mb-2">1500+</div>
                <div className="text-gray-300">Programs Available</div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-white px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 flex items-center">
              <UserGroupIcon className="h-8 w-8 mr-2 text-emerald-600" />
              Student Experiences
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "Chen Xiaoting",
                  program: "International Relations",
                  university: "Peking University",
                  text: "The cultural immersion and academic resources here are unparalleled. The admission team helped me navigate every step smoothly."
                },
                {
                  name: "Raj Patel",
                  program: "Computer Science",
                  university: "Tsinghua University",
                  text: "As an international student, I was nervous about the process. The support I received made everything stress-free and efficient."
                },
                {
                  name: "Fatima Al-Mansoori",
                  program: "Biomedical Engineering",
                  university: "Zhejiang University",
                  text: "The scholarship guidance was invaluable. Now I'm studying at one of Asia's top universities with full financial support!"
                }
              ].map((testimonial, i) => (
                <div
                  key={i}
                  className="bg-emerald-50 rounded-xl p-6"
                >
                  <div className="flex items-center mb-4">
                    <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center mr-4">
                      <span className="text-emerald-600 font-bold">
                        {testimonial.name[0]}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">
                        {testimonial.program}<br/>{testimonial.university}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">
                    {testimonial.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-gradient-to-r from-[#0a192f] to-[#64ffda] text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Start Your Chinese Education Journey Today
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Get free personalized guidance from our admission experts
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link
                href={`https://wa.me/923216134645`}
                className="bg-white text-emerald-800 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
              >
                Get Free Consultation
              </Link>
              <Link
                href="/Universities"
                className="border-2 border-white px-8 py-4 rounded-lg hover:bg-white/10 transition-colors duration-300"
              >
                Browse All Universities
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
import Image from "next/image";
import {
  ShieldCheckIcon,
  StarIcon,
  AcademicCapIcon,
  UserGroupIcon,
  GlobeAltIcon,
  ChartBarIcon,
  UserCircleIcon,
  BuildingOfficeIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

export default function About() {
  const teamMembers = [
    {
      name: "Edward S. Leon",
      role: "Founder & CEO",
      image: "/CEO.webp",
      bio: "Visionary leader and global education advocate with over a decade of experience in student mobility",
    },
    {
      name: "Regional Director",
      role: "Regional Leadership",
      image: "/Regional.avif",
      bio: "Experts coordinating partnerships and student support across regions",
    },
    {
      name: "Admissions Team",
      role: "Admissions Specialists",
      image: "/Admission.avif",
      bio: "Experts in international admissions and visa documentation",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#112240] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-64 md:h-96">
              <Image
                src="/diverseStudents.jpg"
                alt="Global Education Network"
                fill
                className="object-cover rounded-lg shadow-xl"
                priority
              />
            </div>
            <div className="space-y-4">
              <GlobeAltIcon className="h-12 w-12 text-green-600" />
              <h1 className="text-4xl font-bold text-white">
                Your Gateway to Global Education
              </h1>
              <p className="text-lg text-gray-400">
                Founded in 2018 by Edward S. Leon, Exodus International bridges
                the gap between ambitious students and quality education
                worldwide. With headquarters in Canada and operational branches
                in Pakistan, we combine global vision with local support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                name: "Integrity",
                icon: (
                  <ShieldCheckIcon className="h-16 w-16 text-green-600 mx-auto" />
                ),
                desc: "Honest communication and clear processes",
              },
              {
                name: "Excellence",
                icon: <StarIcon className="h-16 w-16 text-green-600 mx-auto" />,
                desc: "High standards in all operations",
              },
              {
                name: "Empowerment",
                icon: (
                  <AcademicCapIcon className="h-16 w-16 text-green-600 mx-auto" />
                ),
                desc: "Tools for global success",
              },
              {
                name: "Diversity & Inclusion",
                icon: (
                  <UserGroupIcon className="h-16 w-16 text-green-600 mx-auto" />
                ),
                desc: "Respect for all backgrounds",
              },
            ].map((value) => (
              <div
                key={value.name}
                className="text-center p-6 bg-white shadow-lg rounded-lg hover:shadow-xl transition-shadow"
              >
                <div className="mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{value.name}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#112240] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-3xl text-white font-bold">Our Mission</h2>
              <p className="text-gray-400 text-lg">
                Empowering students with transparent guidance and full support —
                from choosing the right program to settling abroad.
              </p>
              <div className="relative h-64 rounded-lg overflow-hidden">
                <Image
                  src="/Miss3.webp"
                  alt="Student Counseling"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl text-white font-bold">Our Vision</h2>
              <p className="text-gray-400 text-lg">
                To be the global leader in ethical education consultancy,
                shaping future citizens through accessible pathways across
                continents.
              </p>
              <div className="relative h-64 rounded-lg overflow-hidden">
                <Image
                  src="/Vision.webp"
                  alt="Global Network"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>
          <div className="relative pl-8 space-y-10">
            {[
              {
                year: "2018",
                event: "Company founded by Edward S. Leon",
                icon: <UserCircleIcon className="h-6 w-6 text-white" />,
              },
              {
                year: "2019",
                event: "First branch launched with 100+ placements in China",
                icon: <BuildingOfficeIcon className="h-6 w-6 text-white" />,
              },
              {
                year: "2021",
                event: "Partnerships with 25+ universities worldwide",
                icon: <GlobeAltIcon className="h-6 w-6 text-white" />,
              },
              {
                year: "2023",
                event: "YouTube channel surpassed 5M views",
                icon: <ChartBarIcon className="h-6 w-6 text-white" />,
              },
              {
                year: "2025",
                event: "1000+ students placed (projection)",
                icon: <AcademicCapIcon className="h-6 w-6 text-white" />,
              },
            ].map((milestone, index) => (
              <div
                key={index}
                className="relative pl-8 border-l-4 border-green-600"
              >
                <div className="absolute w-8 h-8 bg-green-600 rounded-full -left-4 top-0 flex items-center justify-center">
                  {milestone.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {milestone.year}
                </h3>
                <p className="text-gray-600 mt-2">{milestone.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management Team */}
      <section className="bg-[#112240] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-white font-bold text-center mb-12">
            Leadership Team
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48 w-full mb-4 rounded-t-lg overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-green-600 text-sm mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#1c355c] to-[#64ffda] text-white rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-shadow duration-300">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4 bg-clip-text text-white bg-gradient-to-r from-green-200 to-white">
                  Start Your Global Journey
                </h2>
                <p className="text-lg text-white">
                  Get personalized guidance from our experts
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                {/* Contact Information */}
                <div className="space-y-8 relative">
                  <div className="absolute -top-4 -left-4 w-24 h-24  rounded-full blur-xl"></div>
                  <div className="space-y-6 z-10">
                    <div className="flex items-center space-x-4 group">
                      <div className="p-3 bg-green-800/20 rounded-full">
                        <PhoneIcon className="h-6 w-6 text-white group-hover:text-white transition-colors" />
                      </div>
                      <a
                        href="tel:+923216134645"
                        className="text-lg text-white transition-colors"
                      >
                        +92 321 6134645
                      </a>
                    </div>

                    <div className="flex items-center space-x-4 group">
                      <div className="p-3 bg-green-800/20 rounded-full">
                        <EnvelopeIcon className="h-6 w-6 text-white group-hover:text-white transition-colors" />
                      </div>
                      <a
                        href="mailto:Theexodus110@gmail.com"
                        className="text-lg text-white transition-colors"
                      >
                        Theexodus110@gmail.com
                      </a>
                    </div>

                    <div className="flex items-center space-x-4 group">
                      <div className="p-3 bg-green-800/20 rounded-full">
                        <MapPinIcon className="h-6 w-6 text-white group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-lg">
                        1261 Main St Unit 3, Winnipeg, Canada
                      </span>
                    </div>
                  </div>

                  {/* Decorative Pattern */}
                </div>

                {/* Contact Form */}
                <form className="space-y-6">
                  <div className="space-y-4">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Name"
                        className="w-full px-6 py-4 rounded-xl bg-white/90 text-gray-900 
                    focus:ring-2 focus:ring-green-300 focus:bg-white
                    transition-all duration-200 placeholder-gray-500"
                      />
                    </div>

                    <div className="relative">
                      <input
                        type="email"
                        placeholder="Email"
                        className="w-full px-6 py-4 rounded-xl bg-white/90 text-gray-900 
                    focus:ring-2 focus:ring-green-300 focus:bg-white
                    transition-all duration-200 placeholder-gray-500"
                      />
                    </div>

                    <div className="relative">
                      <textarea
                        rows="4"
                        placeholder="Your Message"
                        className="w-full px-6 py-4 rounded-xl bg-white/90 text-gray-900 
                    focus:ring-2 focus:ring-green-300 focus:bg-white
                    transition-all duration-200 placeholder-gray-500"
                      ></textarea>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center space-x-2 
                px-8 py-4 bg-white text-green-700 rounded-xl font-bold
                hover:bg-green-50 hover:text-green-800 
                transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <span>Send Message</span>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      ></path>
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

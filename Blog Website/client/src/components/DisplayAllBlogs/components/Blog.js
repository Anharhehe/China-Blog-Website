"use client";
import Image from "next/image";
import { CalendarIcon, ClockIcon, UserCircleIcon } from "@heroicons/react/24/outline";

export default function Blog({ blog }) {
  return (
    <div className="max-w-2xl mx-auto group ">
      <div className="p-6 bg-white rounded-xl shadow-md ">
        {blog.imageUrl && (
          <div className="relative w-full h-56 mb-6 rounded-xl overflow-hidden">
            <Image
              src={blog.imageUrl}
              alt={blog.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-black/10 to-transparent" />
          </div>
        )}
        
        {/* Categories/Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {blog.categories?.map((category, index) => (
            <span 
              key={index}
              className="px-3 py-1 text-sm bg-emerald-100 text-emerald-800 rounded-full"
            >
              {category}
            </span>
          ))}
        </div>

        <h3 className="text-2xl font-bold mb-3 text-gray-800 hover:text-emerald-600 transition-colors">
          {blog.title}
        </h3>
        
        <p className="text-gray-600 mb-4 leading-relaxed">
          {blog.content}
        </p>

        <div className="flex items-center text-sm text-gray-500 space-x-4">
          <div className="flex items-center">
            <UserCircleIcon className="h-5 w-5 mr-1.5 text-emerald-600" />
            <span className="font-medium text-emerald-600">{blog.author.username}</span>
          </div>
          
          <div className="flex items-center">
            <CalendarIcon className="h-5 w-5 mr-1.5 text-gray-400" />
            <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
          </div>
          
          
        </div>
      </div>
    </div>
  );
}
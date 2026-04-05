"use client";

import { useEffect, useState } from "react";
import useBlogStore from "@/store/blogStore";
import Blogs from "./components/Blogs";

export default function AllBlogsList({ pageSize = 10 }) {
  const { blogs, totalPages, isLoading, error, fetchBlogs } = useBlogStore();
  const [pageNum, setPageNum] = useState(1);

  useEffect(() => {
    fetchBlogs({ page: pageNum, limit: pageSize });
  }, [pageNum, pageSize]);

  const handlePrev = () => pageNum > 1 && setPageNum(pageNum - 1);
  const handleNext = () => pageNum < totalPages && setPageNum(pageNum + 1);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">All Blogs</h2>

      {isLoading ? (
        <p>Loading blogs...</p>
      ) : error ? (
        <p className="text-red-600">Error: {error}</p>
      ) : (
        <>
          <Blogs blogs={blogs} />

          <div className="flex justify-between items-center mt-6">
            <button
              onClick={handlePrev}
              disabled={pageNum === 1}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm">
              Page {pageNum} of {totalPages}
            </span>
            <button
              onClick={handleNext}
              disabled={pageNum === totalPages}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

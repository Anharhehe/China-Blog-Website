"use client";
import Link from "next/link";
import Blog from "./Blog";

export default function Blogs({ blogs }) {
  return (
    <div className="space-y-6">
      {blogs.map(blog => (
        <Link
          key={blog._id}
          href={`/Blogs/${blog._id}`}
          className="block "
        >
          <Blog blog={blog} />
        </Link>
      ))}
    </div>
  );
}

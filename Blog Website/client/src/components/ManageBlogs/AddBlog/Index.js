"use client";
import React, { useState, useEffect } from "react";
import useBlogStore from "@/store/blogStore";

export default function ManageBlogs({ onEdit }) {
  const { blogs, totalPages, isLoading, error, fetchBlogs, deleteBlog } = useBlogStore();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("recent");
  const [page, setPage] = useState(1);

  // fetch when page, filter or search change
  useEffect(() => {
    fetchBlogs({ page, limit: 20, search, status: filter === "recent" ? undefined : filter });
  }, [page, filter, search]);

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this blog?")) {
      await deleteBlog(id);
      // if deleting last item on page and now empty, go back a page
      if (blogs.length === 1 && page > 1) setPage(page - 1);
      else fetchBlogs({ page, limit: 20, search, status: filter === "recent" ? undefined : filter });
    }
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex items-center mb-4 space-x-4">
        <input
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          placeholder="Search blogs…"
          className="flex-1 px-4 py-2 border rounded"
        />
        <select
          value={filter}
          onChange={(e) => { setFilter(e.target.value); setPage(1); }}
          className="px-4 py-2 border rounded"
        >
          <option value="recent">All (recent)</option>
          <option value="published">Published</option>
          <option value="draft">Drafts</option>
        </select>
      </div>

      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2 text-left">Title</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Author</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {blogs.map((b) => (
            <tr key={b._id} className="border-t">
              <td className="px-4 py-2">{b.title}</td>
              <td className="px-4 py-2 text-center capitalize">{b.status}</td>
              <td className="px-4 py-2">{b.author.username}</td>
              <td className="px-4 py-2 space-x-2">
                <button
                  onClick={() => onEdit(b._id)}
                  className="px-3 py-1 bg-blue-600 text-white rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(b._id)}
                  className="px-3 py-1 bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 flex justify-between items-center text-sm text-gray-600">
        <button
          onClick={() => page > 1 && setPage(page - 1)}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span>Page {page} of {totalPages}</span>
        <button
          onClick={() => page < totalPages && setPage(page + 1)}
          disabled={page === totalPages}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
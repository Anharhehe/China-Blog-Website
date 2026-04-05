"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import useBlogStore from "@/store/blogStore";

export default function EditBlog({ blogId, onSuccess }) {
  const router = useRouter();
  const { currentBlog, fetchBlogById, updateBlog, isLoading, error } = useBlogStore();
  const [form, setForm] = useState(null);

  // load blog once
  useEffect(() => {
    fetchBlogById(blogId);
  }, [blogId]);

  // when store populates currentBlog, fill form
  useEffect(() => {
    if (currentBlog?._id === blogId) {
      setForm({
        title: currentBlog.title,
        content: currentBlog.content,
        imageUrl: currentBlog.imageUrl || "",
        tags: currentBlog.tags.join(", "),
        categories: currentBlog.categories.join(", "),
        status: currentBlog.status,
      });
    }
  }, [currentBlog]);

  if (!form) return <p>Loading...</p>;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateBlog(blogId, {
        ...form,
        tags: form.tags.split(",").map((t) => t.trim()),
        categories: form.categories.split(",").map((c) => c.trim()),
      });
      onSuccess();         // go back to list
    } catch {
      // error in store
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Edit Blog</h2>
      {error && <p className="text-red-600">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* same inputs as AddBlog */}
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          required
          className="w-full px-4 py-2 border rounded"
        />
        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="Content"
          rows={6}
          required
          className="w-full px-4 py-2 border rounded"
        />
        <input
          name="imageUrl"
          value={form.imageUrl}
          onChange={handleChange}
          placeholder="Image URL"
          className="w-full px-4 py-2 border rounded"
        />
        <input
          name="tags"
          value={form.tags}
          onChange={handleChange}
          placeholder="Tags (comma separated)"
          className="w-full px-4 py-2 border rounded"
        />
        <input
          name="categories"
          value={form.categories}
          onChange={handleChange}
          placeholder="Categories (comma separated)"
          className="w-full px-4 py-2 border rounded"
        />
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded"
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
        >
          {isLoading ? "Updating..." : "Update Blog"}
        </button>
      </form>
    </div>
  );
}

"use client";
import React, { useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute/ProtectedRoute";
import AdminProtectedRoute from "@/components/AdminProtectedRoute/Index";
import AddBlog from "@/components/ManageBlogs/AddBlog/Index";
import EditBlog from "@/components/ManageBlogs/EditBlog/Index";
import ManageBlogs from "@/components/ManageBlogs/ViewBlog/Index";
import useBlogStore from "@/store/blogStore";

export default function AdminDashboard() {
  const [mode, setMode] = useState("list");    // 'list' | 'add' | 'edit'
  const [editingId, setEditingId] = useState(null);

  const onEdit = (id) => {
    setEditingId(id);
    setMode("edit");
  };
  const reset = () => {
    setEditingId(null);
    setMode("list");
  };

  return (
    <ProtectedRoute>
      <AdminProtectedRoute>
        <div className="container mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
          <div className="mb-6 flex space-x-4">
            <button
              onClick={() => setMode("list")}
              className={`py-2 px-4 rounded ${mode === "list" ? "bg-green-600 text-white" : "bg-gray-200"}`}
            >
              Manage
            </button>
            <button
              onClick={() => { reset(); setMode("add"); }}
              className={`py-2 px-4 rounded ${mode === "add" ? "bg-green-600 text-white" : "bg-gray-200"}`}
            >
              Add
            </button>
          </div>

          {mode === "list"  && <ManageBlogs onEdit={onEdit} />}
          {mode === "add"   && <AddBlog onSuccess={reset} />}
          {mode === "edit"  && editingId && <EditBlog blogId={editingId} onSuccess={reset} />}
        </div>
      </AdminProtectedRoute>
    </ProtectedRoute>
  );
}

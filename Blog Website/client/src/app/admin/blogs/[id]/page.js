"use client";

import { use } from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { format } from "date-fns";
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import useBlogStore from "@/store/blogStore";
import ProtectedRoute from "@/components/ProtectedRoute/ProtectedRoute";
import AdminProtectedRoute from "@/components/AdminProtectedRoute/Index";

export default function BlogDetails({ params }) {
  // Unwrap the params promise
  const { id } = use(params);
  const router = useRouter();
  const { currentBlog, isLoading, error, fetchBlogById, addComment } = useBlogStore();
  const [commentContent, setCommentContent] = useState("");

  useEffect(() => {
    if (id) fetchBlogById(id);
  }, [id, fetchBlogById]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!id || !commentContent.trim()) return;
    await addComment(id, commentContent.trim());
    setCommentContent("");
  };

  if (isLoading) return <div className="p-8 text-center">Loading...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

  // Safely format dates, avoiding invalid values
  const formattedCreatedAt = currentBlog?.createdAt
    ? format(new Date(currentBlog.createdAt), "MMM dd, yyyy")
    : "";

  return (
    <ProtectedRoute>
            <AdminProtectedRoute>
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/admin/blogs"
          className="flex items-center text-gray-600 hover:text-gray-900 mb-8"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Back to Articles
        </Link>

        <article className="bg-white rounded-xl shadow-sm p-8">
          {currentBlog?.imageUrl && (
            <div className="relative h-64 mb-6 rounded-lg overflow-hidden">
              <Image
                src={currentBlog.imageUrl}
                alt={currentBlog.title}
                fill
                className="object-cover"
              />
            </div>
          )}

          <h1 className="text-4xl font-bold mb-4">{currentBlog?.title}</h1>

          <div className="flex items-center space-x-4 text-gray-500 mb-8">
            <span className="text-sm">
              By {currentBlog?.author?.name || "Unknown"} • {formattedCreatedAt}
            </span>
            <span
              className={`px-2 py-1 text-xs rounded-full ${
                currentBlog?.status === "published"
                  ? "bg-green-100 text-green-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              {currentBlog?.status}
            </span>
          </div>

          <div
            className="prose max-w-none mb-8"
            dangerouslySetInnerHTML={{ __html: currentBlog?.content }}
          />

          <section className="border-t pt-8">
            <h2 className="text-2xl font-bold mb-6">
              Comments ({currentBlog?.comments?.length || 0})
            </h2>

            <form onSubmit={handleAddComment} className="mb-8">
              <textarea
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                className="w-full p-4 border rounded-lg mb-4"
                placeholder="Add a comment..."
                rows={3}
              />
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
              >
                Post Comment
              </button>
            </form>

            {currentBlog?.comments?.map((comment) => {
              const formattedCommentDate = comment.createdAt
                ? format(new Date(comment.createdAt), "MMM dd, yyyy")
                : "";

              return (
                <div key={comment._id} className="bg-gray-50 p-4 rounded-lg mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">
                      {comment.author?.username || "Anonymous"}
                    </span>
                    <span className="text-sm text-gray-500">
                      {formattedCommentDate}
                    </span>
                  </div>
                  <p className="text-gray-600">{comment.content}</p>
                </div>
              );
            })}
          </section>
        </article>
      </div>
    </div>
    </AdminProtectedRoute>
        </ProtectedRoute>

  );
}
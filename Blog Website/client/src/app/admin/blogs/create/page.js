// app/admin/blogs/create/page.js & edit/[id]/page.js
'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import useBlogStore from '@/store/blogStore';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import ProtectedRoute from '@/components/ProtectedRoute/ProtectedRoute';
import AdminProtectedRoute from '@/components/AdminProtectedRoute/Index';

export default function BlogForm({ params }) {
  const isEdit = params?.id;
  const router = useRouter();
  const { currentBlog, isLoading, error, fetchBlogById, createBlog, updateBlog } = useBlogStore();
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    if (isEdit) {
      fetchBlogById(params.id);
    }
  }, [isEdit, params.id]);

  useEffect(() => {
    if (isEdit && currentBlog) {
      setValue('title', currentBlog.title);
      setValue('content', currentBlog.content);
      setValue('imageUrl', currentBlog.imageUrl);
      setValue('tags', currentBlog.tags.join(', '));
      setValue('status', currentBlog.status);
    }
  }, [currentBlog, isEdit, setValue]);

  const onSubmit = async (data) => {
    const formattedData = {
      ...data,
      tags: data.tags.split(',').map(tag => tag.trim()),
      categories: [] // Add category handling if needed
    };

    try {
      const result = isEdit 
        ? await updateBlog(params.id, formattedData)
        : await createBlog(formattedData);
      
      if (result) router.push(`/admin/blogs/${result._id}`);
    } catch (err) {
      console.error('Submission error:', err);
    }
  };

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

        <div className="bg-white rounded-xl shadow-sm p-8">
          <h1 className="text-3xl font-bold mb-8">
            {isEdit ? 'Edit Blog Post' : 'Create New Blog Post'}
          </h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                {...register('title', { required: 'Title is required' })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
              />
              {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
              <textarea
                {...register('content', { required: 'Content is required' })}
                rows="12"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
              />
              {errors.content && <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Featured Image URL</label>
              <input
                {...register('imageUrl')}
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma separated)</label>
              <input
                {...register('tags')}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                {...register('status', { required: 'Status is required' })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className="border-t pt-6">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
              >
                {isLoading ? 'Saving...' : isEdit ? 'Update Post' : 'Publish Post'}
              </button>
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </div>
          </form>
        </div>
      </div>
    </div>
    </AdminProtectedRoute>
    </ProtectedRoute>
  );
}
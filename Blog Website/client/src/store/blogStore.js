// store/blogStore.js
import { create } from "zustand";

const API_BASE = "http://localhost:4000/api/blogs";

const useBlogStore = create((set, get) => ({
  // state
  blogs: [],
  currentBlog: null,
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0,
  isLoading: false,
  error: null,

  // actions
  fetchBlogs: async ({ page = 1, limit = 10, author, tags, status, search } = {}) => {
    set({ isLoading: true, error: null });
    try {
      // build query params
      const params = new URLSearchParams({ page, limit });
      if (author) params.append('author', author);
      if (tags)   params.append('tags', tags);
      if (status) params.append('status', status);
      if (search) params.append('search', search);

      // fetch list
      const res = await fetch(`${API_BASE}?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to fetch blogs');

      set({
        blogs: data.blogs,
        page: data.page,
        limit,
        total: data.total,
        totalPages: data.totalPages,
        isLoading: false
      });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  fetchBlogById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch(`${API_BASE}/${id}`);
      const blog = await res.json();
      if (!res.ok) throw new Error(blog.message || "Failed to fetch blog");
      set({ currentBlog: blog, isLoading: false });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  createBlog: async ({
    title,
    content,
    imageUrl,
    tags,
    categories,
    status,
  }) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": token,
        },
        body: JSON.stringify({
          title,
          content,
          imageUrl,
          tags,
          categories,
          status,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create blog");
      // prepend new blog
      set((state) => ({
        blogs: [data.blog, ...state.blogs],
        isLoading: false,
      }));
      return data.blog;
    } catch (err) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  updateBlog: async (id, updates) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": token,
        },
        body: JSON.stringify(updates),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update blog");
      set((state) => ({
        blogs: state.blogs.map((b) => (b._id === id ? data.blog : b)),
        currentBlog:
          state.currentBlog?._id === id ? data.blog : state.currentBlog,
        isLoading: false,
      }));
      return data.blog;
    } catch (err) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  deleteBlog: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE}/${id}`, {
        method: "DELETE",
        headers: { "x-auth-token": token },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to delete blog");
      set((state) => ({
        blogs: state.blogs.filter((b) => b._id !== id),
        currentBlog: state.currentBlog?._id === id ? null : state.currentBlog,
        isLoading: false,
      }));
      return true;
    } catch (err) {
      set({ error: err.message, isLoading: false });
      return false;
    }
  },

  addComment: async (blogId, content) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE}/${blogId}/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": token,
        },
        body: JSON.stringify({ content }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to add comment");
      // update currentBlog comments
      set((state) => {
        if (state.currentBlog && state.currentBlog._id === blogId) {
          return {
            currentBlog: {
              ...state.currentBlog,
              comments: data.comments,
            },
            isLoading: false,
          };
        }
        return { isLoading: false };
      });
      return data.comments;
    } catch (err) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  setPage: (page) => {
    set({ page });
    // immediately refetch on page change
    const { limit, fetchBlogs, selectedStatus, searchTerm } = get();
    fetchBlogs({
      page,
      limit,
      status: selectedStatus !== "all" ? selectedStatus : undefined,
      search: searchTerm,
    });
  },
}));

export default useBlogStore;

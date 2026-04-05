// controllers/blogController.js
const Blog = require('../models/Blog');
const mongoose=require("mongoose")
// Create a new blog
exports.createBlog = async (req, res) => {
  try {
    const { title, content, imageUrl, tags, categories, status } = req.body;
    const blog = await Blog.create({
      title, content, imageUrl,
      tags, categories,
      status: status || 'draft',
      author: req.user.id
    });
    res.status(201).json({ message: 'Blog created', blog });
  } catch (err) {
    console.error('Create Blog Error:', err);
    res.status(500).json({ message: 'Failed to create blog', error: err.message });
  }
};

// Get all blogs, with filtering & pagination
exports.getAllBlogs = async (req, res) => {
  try {
    const { page = 1, limit = 10, author, tags, status, search } = req.query;
    const filter = {};
    if (author) filter.author = author;
    if (status) filter.status = status;
    if (tags) filter.tags = { $in: tags.split(',').map(t => t.trim().toLowerCase()) };
    if (search) filter.$text = { $search: search };

    const blogs = await Blog.find(filter)
      .populate('author', 'username email')
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Blog.countDocuments(filter);
    res.json({
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      total,
      blogs
    });
  } catch (err) {
    console.error('Get All Blogs Error:', err);
    res.status(500).json({ message: 'Failed to fetch blogs', error: err.message });
  }
};

// Get a single blog by slug or ID
exports.getBlogById = async (req, res) => {
  try {
    const query = mongoose.Types.ObjectId.isValid(req.params.id)
      ? { _id: req.params.id }
      : { slug: req.params.id };
    const blog = await Blog.findOne(query)
      .populate('author', 'username email')
      .populate('comments.author', 'username');
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    // increment view count
    blog.views++;
    await blog.save();

    res.json(blog);
  } catch (err) {
    console.error('Get Blog Error:', err);
    res.status(500).json({ message: 'Failed to fetch blog', error: err.message });
  }
};

// Update a blog
exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    // Only author or admin
    if (blog.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    Object.assign(blog, req.body);
    await blog.save();
    res.json({ message: 'Blog updated', blog });
  } catch (err) {
    console.error('Update Blog Error:', err);
    res.status(500).json({ message: 'Failed to update blog', error: err.message });
  }
};

// Delete a blog

// Delete a blog
exports.deleteBlog = async (req, res) => {
  try {
    // 1) Fetch the blog
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // 2) Authorization check
    if (blog.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Unauthorized" });
    }

    // 3) Delete the document
    //    Using deleteOne() on the document instance (new in Mongoose 6+)
    await blog.deleteOne();

    // 4) Return success
    return res.json({ message: "Blog deleted" });
  } catch (err) {
    console.error("Delete Blog Error:", err);
    return res
      .status(500)
      .json({ message: "Failed to delete blog", error: err.message });
  }
};
// Add a comment
exports.addComment = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    blog.comments.push({
      author: req.user.id,
      content: req.body.content
    });
    await blog.save();
    res.status(201).json({ message: 'Comment added', comments: blog.comments });
  } catch (err) {
    console.error('Add Comment Error:', err);
    res.status(500).json({ message: 'Failed to add comment', error: err.message });
  }
};

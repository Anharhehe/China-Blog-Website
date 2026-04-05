// routes/blogRoutes.js
const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/authMiddleware');
const {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  addComment
} = require('../controllers/blogController');

// Public
router.get('/',        getAllBlogs);         // ?page=&limit=&author=&tags=&status=&search=
router.get('/:id',     getBlogById);

// Protected
router.post('/',             authenticate, createBlog);
router.put('/:id',           authenticate, updateBlog);
router.delete('/:id',        authenticate, deleteBlog);
router.post('/:id/comments', authenticate, addComment);

module.exports = router;

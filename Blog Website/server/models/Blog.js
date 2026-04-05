// models/Blog.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const slugify = require('slugify');

const commentSchema = new Schema({
  author:    { type: Schema.Types.ObjectId, ref: 'User', required: true },
  content:   { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const blogSchema = new Schema({
  title:        { type: String, required: true, trim: true },
  slug:         { type: String, required: true, unique: true },
  summary:      { type: String, trim: true },
  content:      { type: String, required: true },
  imageUrl:     { type: String },
  tags:         [{ type: String, lowercase: true, trim: true }],
  categories:   [{ type: String, lowercase: true, trim: true }],
  author:       { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status:       { type: String, enum: ['draft', 'published'], default: 'draft' },
  views:        { type: Number, default: 0 },
  likes:        { type: Number, default: 0 },
  comments:     [commentSchema],
  publishedAt:  { type: Date }
}, { timestamps: true });

// Auto-generate slug & summary, set publishedAt
blogSchema.pre('validate', function(next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  if (!this.summary && this.content) {
    // first 200 chars as summary
    this.summary = this.content.slice(0, 200) + (this.content.length > 200 ? '…' : '');
  }
  if (this.isModified('status') && this.status === 'published' && !this.publishedAt) {
    this.publishedAt = Date.now();
  }
  next();
});

// Virtual for approximate read time (words/200 wpm)
blogSchema.virtual('readTime').get(function() {
  const words = this.content.split(/\s+/).length;
  return Math.ceil(words / 200) + ' min read';
});

module.exports = mongoose.model('Blog', blogSchema);

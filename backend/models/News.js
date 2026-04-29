const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  titleEn: {
    type: String,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  contentEn: {
    type: String
  },
  summary: {
    type: String,
    trim: true
  },
  summaryEn: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    enum: ['policy', 'industry', 'technology', 'notice'],
    default: 'industry'
  },
  coverImage: {
    type: String
  },
  isTop: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'offline'],
    default: 'draft'
  },
  views: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  publishedAt: {
    type: Date
  }
});

newsSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  if (this.status === 'published' && !this.publishedAt) {
    this.publishedAt = Date.now();
  }
  next();
});

newsSchema.index({ title: 'text', content: 'text' });

module.exports = mongoose.model('News', newsSchema);
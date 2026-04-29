const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  titleEn: {
    type: String,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  descriptionEn: {
    type: String
  },
  client: {
    type: String,
    trim: true
  },
  clientEn: {
    type: String,
    trim: true
  },
  industry: {
    type: String,
    trim: true
  },
  industryEn: {
    type: String,
    trim: true
  },
  coverImage: {
    type: String
  },
  images: [{
    type: String
  }],
  status: {
    type: String,
    enum: ['draft', 'published', 'offline'],
    default: 'draft'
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

projectSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  if (this.status === 'published' && !this.publishedAt) {
    this.publishedAt = Date.now();
  }
  next();
});

module.exports = mongoose.model('Project', projectSchema);
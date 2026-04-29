const mongoose = require('mongoose');

const contentSectionSchema = new mongoose.Schema({
  sectionKey: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  title: {
    type: String,
    trim: true
  },
  titleEn: {
    type: String,
    trim: true
  },
  content: {
    type: String
  },
  contentEn: {
    type: String
  },
  image: {
    type: String
  },
  extraData: {
    type: Object
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

contentSectionSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('ContentSection', contentSectionSchema);
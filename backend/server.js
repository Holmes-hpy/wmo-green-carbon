require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const multer = require('multer');
const path = require('path');
const memoryStore = require('./data/memoryStore');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: '请求过于频繁，请稍后再试'
});

app.use('/api/', apiLimiter);

app.locals.store = memoryStore;

app.use('/api/auth', require('./routes/auth'));
app.use('/api/news', require('./routes/news'));
app.use('/api/banners', require('./routes/banners'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/sections', require('./routes/contentSections'));

app.post('/api/upload', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: '请选择要上传的文件' });
    }
    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({ success: true, message: '上传成功', data: { url: fileUrl, filename: req.file.filename } });
  } catch (error) {
    res.status(500).json({ success: false, message: '上传失败' });
  }
});

app.get('/api/statistics', async (req, res) => {
  try {
    const newsCount = memoryStore.news.countDocuments({ status: 'published' });
    const bannerCount = memoryStore.banners.countDocuments({ status: 'active' });
    const projectCount = memoryStore.projects.countDocuments({ status: 'published' });
    const userCount = memoryStore.users.countDocuments();

    res.json({
      success: true,
      data: {
        news: newsCount,
        banners: bannerCount,
        projects: projectCount,
        users: userCount
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取统计数据失败' });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
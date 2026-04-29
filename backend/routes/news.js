const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, title, category, status } = req.query;
    
    let filter = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (title) filter.title = title;

    const result = req.app.locals.store.news.find(filter);
    let newsList;
    
    if (status === 'published') {
      newsList = result.sort().isTop.descending().createdAt.descending().limit(parseInt(limit));
    } else {
      newsList = result.sort().createdAt.descending().limit(parseInt(limit));
    }

    const total = req.app.locals.store.news.countDocuments(filter);
    
    res.json({
      success: true,
      data: {
        news: newsList,
        total,
        page: parseInt(page),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取新闻列表失败' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const news = req.app.locals.store.news.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({ success: false, message: '新闻不存在' });
    }

    res.json({ success: true, data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取新闻详情失败' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { title, titleCn, category, cover, excerpt, excerptCn, content, contentCn, isTop = false, status = 'draft' } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ success: false, message: '标题和内容不能为空' });
    }

    const news = req.app.locals.store.news.create({
      title,
      titleCn: titleCn || title,
      category: category || '行业动态',
      cover,
      excerpt: excerpt || content.substring(0, 100),
      excerptCn: excerptCn || excerpt || content.substring(0, 100),
      content,
      contentCn: contentCn || content,
      isTop,
      status
    });

    res.json({ success: true, message: '创建成功', data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: '创建失败' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const news = req.app.locals.store.news.update(req.params.id, req.body);
    
    if (!news) {
      return res.status(404).json({ success: false, message: '新闻不存在' });
    }

    res.json({ success: true, message: '更新成功', data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新失败' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const news = req.app.locals.store.news.delete(req.params.id);
    
    if (!news) {
      return res.status(404).json({ success: false, message: '新闻不存在' });
    }

    res.json({ success: true, message: '删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除失败' });
  }
});

router.put('/:id/top', auth, async (req, res) => {
  try {
    const news = req.app.locals.store.news.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({ success: false, message: '新闻不存在' });
    }

    const updatedNews = req.app.locals.store.news.update(req.params.id, { isTop: !news.isTop });
    
    res.json({ success: true, message: '操作成功', data: updatedNews });
  } catch (error) {
    res.status(500).json({ success: false, message: '操作失败' });
  }
});

module.exports = router;
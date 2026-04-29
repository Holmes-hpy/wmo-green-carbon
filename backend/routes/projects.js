const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, category } = req.query;
    
    let filter = { status: 'published' };
    if (category) filter.category = category;

    const result = req.app.locals.store.projects.find(filter);
    const projects = result.sort().createdAt.descending().limit(parseInt(limit));
    const total = req.app.locals.store.projects.countDocuments(filter);

    res.json({
      success: true,
      data: {
        projects,
        total,
        page: parseInt(page),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取项目列表失败' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const project = req.app.locals.store.projects.findById(req.params.id);
    
    if (!project) {
      return res.status(404).json({ success: false, message: '项目不存在' });
    }

    res.json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取项目详情失败' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { title, titleCn, category, cover, excerpt, excerptCn, content, contentCn, client, amount, status = 'draft' } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ success: false, message: '标题和内容不能为空' });
    }

    const project = req.app.locals.store.projects.create({
      title,
      titleCn: titleCn || title,
      category: category || '碳盘查',
      cover,
      excerpt: excerpt || content.substring(0, 100),
      excerptCn: excerptCn || excerpt || content.substring(0, 100),
      content,
      contentCn: contentCn || content,
      client,
      amount,
      status
    });

    res.json({ success: true, message: '创建成功', data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: '创建失败' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const project = req.app.locals.store.projects.update(req.params.id, req.body);
    
    if (!project) {
      return res.status(404).json({ success: false, message: '项目不存在' });
    }

    res.json({ success: true, message: '更新成功', data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新失败' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const project = req.app.locals.store.projects.delete(req.params.id);
    
    if (!project) {
      return res.status(404).json({ success: false, message: '项目不存在' });
    }

    res.json({ success: true, message: '删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除失败' });
  }
});

module.exports = router;
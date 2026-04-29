const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const sections = req.app.locals.store.sections.find();
    res.json({ success: true, data: sections });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取内容板块失败' });
  }
});

router.get('/:key', async (req, res) => {
  try {
    const section = req.app.locals.store.sections.findOne({ sectionKey: req.params.key });
    
    if (!section) {
      return res.status(404).json({ success: false, message: '内容板块不存在' });
    }

    res.json({ success: true, data: section });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取内容板块失败' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { sectionKey, name, description, content, contentCn } = req.body;
    
    if (!sectionKey || !name) {
      return res.status(400).json({ success: false, message: '板块标识和名称不能为空' });
    }

    const existing = req.app.locals.store.sections.findOne({ sectionKey });
    if (existing) {
      return res.status(400).json({ success: false, message: '板块标识已存在' });
    }

    const section = req.app.locals.store.sections.create({
      sectionKey,
      name,
      description: description || '',
      content: content || '',
      contentCn: contentCn || content || ''
    });

    res.json({ success: true, message: '创建成功', data: section });
  } catch (error) {
    res.status(500).json({ success: false, message: '创建失败' });
  }
});

router.put('/:key', auth, async (req, res) => {
  try {
    const { content, contentCn } = req.body;
    
    const section = req.app.locals.store.sections.update({ sectionKey: req.params.key }, { content, contentCn });
    
    if (!section) {
      return res.status(404).json({ success: false, message: '内容板块不存在' });
    }

    res.json({ success: true, message: '更新成功', data: section });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新失败' });
  }
});

router.delete('/:key', auth, async (req, res) => {
  try {
    const section = req.app.locals.store.sections.delete({ sectionKey: req.params.key });
    
    if (!section) {
      return res.status(404).json({ success: false, message: '内容板块不存在' });
    }

    res.json({ success: true, message: '删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除失败' });
  }
});

module.exports = router;
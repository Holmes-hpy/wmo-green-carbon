const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const banners = req.app.locals.store.banners.find({ status: 'active' }).sort().sortOrder.ascending();
    res.json({ success: true, data: banners });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取Banner列表失败' });
  }
});

router.get('/all', auth, async (req, res) => {
  try {
    const banners = req.app.locals.store.banners.find().sort().sortOrder.ascending();
    res.json({ success: true, data: banners });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取Banner列表失败' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { title, titleCn, image, link, sortOrder = 1 } = req.body;
    
    if (!title || !image) {
      return res.status(400).json({ success: false, message: '标题和图片不能为空' });
    }

    const banner = req.app.locals.store.banners.create({
      title,
      titleCn: titleCn || title,
      image,
      link,
      sortOrder
    });

    res.json({ success: true, message: '创建成功', data: banner });
  } catch (error) {
    res.status(500).json({ success: false, message: '创建失败' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const banner = req.app.locals.store.banners.update(req.params.id, req.body);
    
    if (!banner) {
      return res.status(404).json({ success: false, message: 'Banner不存在' });
    }

    res.json({ success: true, message: '更新成功', data: banner });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新失败' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const banner = req.app.locals.store.banners.delete(req.params.id);
    
    if (!banner) {
      return res.status(404).json({ success: false, message: 'Banner不存在' });
    }

    res.json({ success: true, message: '删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除失败' });
  }
});

router.put('/sort', auth, async (req, res) => {
  try {
    const { ids } = req.body;
    
    ids.forEach((id, index) => {
      req.app.locals.store.banners.update(id, { sortOrder: index + 1 });
    });

    res.json({ success: true, message: '排序成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '排序失败' });
  }
});

module.exports = router;
// routes/noteRoutes.js
const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');
const authMiddleware = require('../middlewares/authMiddleware');
const { validateCreateNote, validateUpdateNote } = require('../middlewares/noteValidator');


// Lấy tất cả ghi chú (có thể filter theo courseId, search, pagination)
// GET /notes?courseId=1&search=abc&page=1&limit=10
router.get('/', authMiddleware, noteController.getAllNotes);

// Lấy chi tiết một ghi chú
// GET /notes/:id
router.get('/:id', authMiddleware, noteController.getNoteById);

// Tạo ghi chú mới
// POST /notes
router.post('/', authMiddleware, validateCreateNote, noteController.createNote);

// Cập nhật ghi chú
// PUT /notes/:id
router.put('/:id', authMiddleware, validateUpdateNote, noteController.updateNote);

// Xóa ghi chú
// DELETE /notes/:id
router.delete('/:id', authMiddleware, noteController.deleteNote);

// (Tùy chọn) Chia sẻ ghi chú công khai
// POST /notes/:id/share
router.post('/:id/share', authMiddleware, noteController.shareNote);

// (Tùy chọn) Lấy ghi chú công khai bằng token
// GET /notes/public/:token
router.get('/public/:token', noteController.getPublicNoteByToken);

module.exports = router;

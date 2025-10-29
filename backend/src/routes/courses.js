// routes/courseRoutes.js
const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const authMiddleware = require('../middlewares/authMiddleware');
const { validateCreateCourse, validateUpdateCourse, } = require('../middlewares/courseValidator');
const noteRoutes = require('./note');

// Lấy tất cả khóa học (có phân trang)
router.get('/', courseController.getAllCourse);

// Lấy chi tiết một khóa học
router.get('/:id', courseController.getCourseById);

// Tạo khóa học mới (yêu cầu xác thực)
router.post('/', authMiddleware, validateCreateCourse, courseController.create);

// Cập nhật khóa học (yêu cầu xác thực)
router.put('/:id', authMiddleware, validateUpdateCourse, courseController.update);

// Xóa khóa học (yêu cầu xác thực)
router.delete('/:id', authMiddleware, courseController.delete);

// Nested routes cho notes
router.use('/:courseId/notes', noteRoutes);

module.exports = router;

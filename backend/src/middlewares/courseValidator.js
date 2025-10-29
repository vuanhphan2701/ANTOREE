const { body, param, validationResult } = require('express-validator');

// Middleware để xử lý kết quả validation
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// Các quy tắc validation cho việc tạo và cập nhật course
const courseValidationRules = [
    body('title')
        .isString().withMessage('Course title must be a string')
        .trim()
        .notEmpty().withMessage('Course title is required')
        .isLength({ max: 100, min: 3 })
        .withMessage('Course title must not exceed 100 characters')
        .withMessage('Course title must be at least 3 characters long'),
    body('price')
        .optional()
        .isNumeric().withMessage('Price must be a number'),
    body('description')
        .optional()
        .isString().withMessage('Description must be a string')
        .trim()
        .isLength({ max: 500 }).withMessage('Description must not exceed 500 characters'),

];

// Quy tắc validation cho Course ID


module.exports = {
    validateCreateCourse: [...courseValidationRules, handleValidationErrors],
    validateUpdateCourse: [...courseValidationRules, handleValidationErrors],
};
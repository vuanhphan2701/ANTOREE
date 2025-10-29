const { body, validationResult } = require('express-validator');

// Middleware để xử lý kết quả validation
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// Các quy tắc validation cho việc tạo và cập nhật note
const noteValidationRules = [
    body('title')
        .trim()
        .notEmpty().withMessage('Note title is required')
        .isLength({ min: 3, max: 255 }).withMessage('Note title must be between 3 and 255 characters'),

    body('content')
        .optional()
        .isString().withMessage('Content must be a string'),

    body('imageUrl')
        .optional({ checkFalsy: true }) // Cho phép chuỗi rỗng hoặc null
        .isURL().withMessage('Image URL must be a valid URL'),
];

module.exports = {
    validateCreateNote: [...noteValidationRules, handleValidationErrors],
    validateUpdateNote: [...noteValidationRules, handleValidationErrors],
};

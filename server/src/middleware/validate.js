const { body, validationResult } = require('express-validator');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const reservationRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('party_size').isInt({ min: 1, max: 20 }).withMessage('Party size must be 1–20'),
  body('date').isDate().withMessage('Valid date required'),
  body('time').matches(/^\d{2}:\d{2}$/).withMessage('Time format HH:MM required'),
];

const contactRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('message').trim().isLength({ min: 10 }).withMessage('Message too short (min 10 chars)'),
];

module.exports = { handleValidation, reservationRules, contactRules };

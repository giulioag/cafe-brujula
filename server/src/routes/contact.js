const router = require('express').Router();
const ctrl   = require('../controllers/contactController');
const { contactRules, handleValidation } = require('../middleware/validate');

router.post('/', contactRules, handleValidation, ctrl.send);
router.get('/',  ctrl.getAll);

module.exports = router;

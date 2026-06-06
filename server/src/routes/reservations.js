const router = require('express').Router();
const ctrl   = require('../controllers/reservationController');
const { reservationRules, handleValidation } = require('../middleware/validate');

router.post('/',         reservationRules, handleValidation, ctrl.create);
router.get('/',          ctrl.getAll);
router.patch('/:id',     ctrl.updateStatus);

module.exports = router;

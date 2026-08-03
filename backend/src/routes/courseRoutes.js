const express = require('express');

const upload = require('../middleware/upload');
const validateCourse = require('../middleware/validateCourse');
const {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getSummary,
} = require('../controllers/courseController');

const router = express.Router();

router.get('/stats/summary', getSummary);
router.get('/', getCourses);
router.get('/:id', getCourseById);
router.post('/', upload.single('image'), validateCourse(true), createCourse);
router.put('/:id', upload.single('image'), validateCourse(false), updateCourse);
router.delete('/:id', deleteCourse);

module.exports = router;

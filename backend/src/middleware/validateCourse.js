function validateCourse(requiredImage = false) {
  return (req, res, next) => {
    const {
      title,
      price,
      instructor,
      description,
      category,
      duration,
      level,
    } = req.body;

    const errors = [];

    if (!title || !title.trim()) {
      errors.push('Title is required');
    }

    if (!instructor || !instructor.trim()) {
      errors.push('Instructor is required');
    }

    if (price === undefined || price === null || price === '') {
      errors.push('Price is required');
    } else if (Number(price) < 0) {
      errors.push('Price must be greater than 0');
    }

    if (!description || description.trim().length < 30) {
      errors.push('Description must be at least 30 characters');
    }

    if (requiredImage && !req.file) {
      errors.push('Course image is required');
    }

    if (category && !category.trim()) {
      errors.push('Category cannot be empty');
    }

    if (duration && !duration.trim()) {
      errors.push('Duration cannot be empty');
    }

    if (level && !['Beginner', 'Intermediate', 'Advanced'].includes(level)) {
      errors.push('Level must be Beginner, Intermediate, or Advanced');
    }

    if (errors.length > 0) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    next();
  };
}

module.exports = validateCourse;

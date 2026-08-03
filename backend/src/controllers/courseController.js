const Course = require('../models/Course');
const cloudinary = require('../config/cloudinary');
const asyncHandler = require('../middleware/asyncHandler');

function uploadImage(file) {
  return new Promise((resolve, reject) => {
    const base64 = file.buffer.toString('base64');
    const dataUri = `data:${file.mimetype};base64,${base64}`;

    cloudinary.uploader.upload(
      dataUri,
      { folder: 'course-instructor' },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(result);
      }
    );
  });
}

async function removeImage(publicId) {
  if (!publicId) {
    return;
  }

  await cloudinary.uploader.destroy(publicId);
}

const getCourses = asyncHandler(async (req, res) => {
  const {
    q = '',
    category = '',
    level = '',
    sort = '-createdAt',
    page = 1,
    limit = 12,
  } = req.query;

  const filter = {};

  if (q) {
    filter.title = { $regex: q, $options: 'i' };
  }

  if (category) {
    filter.category = category;
  }

  if (level) {
    filter.level = level;
  }

  const pageNumber = Math.max(Number(page), 1);
  const pageSize = Math.max(Number(limit), 1);

  const [courses, total] = await Promise.all([
    Course.find(filter)
      .sort(sort)
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize),
    Course.countDocuments(filter),
  ]);

  res.json({
    courses,
    pagination: {
      page: pageNumber,
      limit: pageSize,
      total,
      pages: Math.ceil(total / pageSize),
    },
  });
});

const getCourseById = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }

  res.json(course);
});

const createCourse = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('Course image is required');
  }

  const uploadedImage = await uploadImage(req.file);

  const course = await Course.create({
    title: req.body.title,
    price: Number(req.body.price),
    instructor: req.body.instructor,
    description: req.body.description,
    image: uploadedImage.secure_url,
    imagePublicId: uploadedImage.public_id,
    category: req.body.category || 'General',
    duration: req.body.duration || '4 weeks',
    level: req.body.level || 'Beginner',
  });

  res.status(201).json(course);
});

const updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }

  let imageData = {
    image: course.image,
    imagePublicId: course.imagePublicId,
  };

  if (req.file) {
    const uploadedImage = await uploadImage(req.file);
    await removeImage(course.imagePublicId);
    imageData = {
      image: uploadedImage.secure_url,
      imagePublicId: uploadedImage.public_id,
    };
  }

  course.title = req.body.title ?? course.title;
  course.price = req.body.price !== undefined ? Number(req.body.price) : course.price;
  course.instructor = req.body.instructor ?? course.instructor;
  course.description = req.body.description ?? course.description;
  course.category = req.body.category ?? course.category;
  course.duration = req.body.duration ?? course.duration;
  course.level = req.body.level ?? course.level;
  course.image = imageData.image;
  course.imagePublicId = imageData.imagePublicId;

  const updatedCourse = await course.save();
  res.json(updatedCourse);
});

const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }

  await removeImage(course.imagePublicId);
  await course.deleteOne();

  res.json({ message: 'Course deleted successfully' });
});

const getSummary = asyncHandler(async (req, res) => {
  const summary = await Course.aggregate([
    {
      $group: {
        _id: null,
        totalCourses: { $sum: 1 },
        totalRevenue: { $sum: '$price' },
        averagePrice: { $avg: '$price' },
      },
    },
  ]);

  const totalCourses = summary[0]?.totalCourses || 0;
  const totalRevenue = summary[0]?.totalRevenue || 0;
  const averagePrice = summary[0]?.averagePrice || 0;
  const totalInstructors = await Course.distinct('instructor').then((items) => items.length);

  res.json({
    totalCourses,
    totalRevenue,
    averagePrice,
    totalInstructors,
  });
});

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getSummary,
};

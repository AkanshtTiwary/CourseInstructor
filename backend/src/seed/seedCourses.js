const mongoose = require('mongoose');
const connectDB = require('../config/db');
const cloudinary = require('../config/cloudinary');
const Course = require('../models/Course');

const sampleCourses = [
  {
    title: 'Modern React Fundamentals',
    price: 49,
    instructor: 'Ava Patel',
    description:
      'Learn React from scratch with hands-on components, hooks, routing, and practical state management patterns.',
    category: 'Frontend',
    duration: '6 weeks',
    level: 'Beginner',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200',
  },
  {
    title: 'Express API Bootcamp',
    price: 59,
    instructor: 'Noah Kim',
    description:
      'Build REST APIs with Express, validation, clean architecture, and error handling patterns used in production apps.',
    category: 'Backend',
    duration: '5 weeks',
    level: 'Intermediate',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200',
  },
  {
    title: 'Cloudinary Media Workflow',
    price: 39,
    instructor: 'Mia Chen',
    description:
      'Learn how to upload, replace, and delete media assets with Cloudinary in a full-stack application.',
    category: 'DevOps',
    duration: '3 weeks',
    level: 'Advanced',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200',
  },
];

async function seed() {
  await connectDB();

  await Course.deleteMany({});

  const createdCourses = [];

  for (const item of sampleCourses) {
    const uploadResult = await cloudinary.uploader.upload(item.imageUrl, {
      folder: 'course-instructor/seed',
    });

    createdCourses.push({
      title: item.title,
      price: item.price,
      instructor: item.instructor,
      description: item.description,
      category: item.category,
      duration: item.duration,
      level: item.level,
      image: uploadResult.secure_url,
      imagePublicId: uploadResult.public_id,
    });
  }

  await Course.insertMany(createdCourses);
  console.log('Seed data inserted successfully');

  await mongoose.connection.close();
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});

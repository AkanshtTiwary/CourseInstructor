import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
});

export function getCourses(params) {
  return api.get('/courses', { params }).then((response) => response.data);
}

export function getCourse(id) {
  return api.get(`/courses/${id}`).then((response) => response.data);
}

export function createCourse(formData) {
  return api.post('/courses', formData).then((response) => response.data);
}

export function updateCourse(id, formData) {
  return api.put(`/courses/${id}`, formData).then((response) => response.data);
}

export function deleteCourse(id) {
  return api.delete(`/courses/${id}`).then((response) => response.data);
}

export function getSummary() {
  return api.get('/courses/stats/summary').then((response) => response.data);
}

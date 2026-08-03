import { useEffect, useState } from 'react';
import CourseCard from '../components/CourseCard';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import { deleteCourse, getCourses } from '../api/courses';

const initialFilters = {
  q: '',
  category: '',
  level: '',
  sort: '-createdAt',
  page: 1,
  limit: 12,
};

function CourseList() {
  const [filters, setFilters] = useState(initialFilters);
  const [courses, setCourses] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);

    getCourses(filters)
      .then((data) => {
        if (!active) return;
        setCourses(data.courses || []);
        setPagination(data.pagination || { page: 1, pages: 1, total: 0 });
      })
      .catch((error) => {
        if (!active) return;
        setMessage(error.response?.data?.message || 'Failed to load courses');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [filters]);

  function updateFilter(event) {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value, page: 1 }));
  }

  function handleDelete(id) {
    if (!window.confirm('Delete this course?')) {
      return;
    }

    deleteCourse(id)
      .then(() => {
        setMessage('Course deleted successfully');
        setFilters((current) => ({ ...current }));
      })
      .catch((error) => {
        setMessage(error.response?.data?.message || 'Failed to delete course');
      });
  }

  function goToPage(nextPage) {
    setFilters((current) => ({ ...current, page: nextPage }));
  }

  return (
    <section>
      <div className="hero">
        <div>
          <p className="eyebrow">MERN + Cloudinary</p>
          <h1>Build a course catalog that feels premium.</h1>
          <p className="hero-copy">
            Create, refine, and present your classes with a cleaner experience that reads like a real studio product.
          </p>
        </div>
        <div className="hero-actions">
          <label>
            Search
            <input name="q" value={filters.q} onChange={updateFilter} placeholder="Search by title" />
          </label>
          <label>
            Category
            <input name="category" value={filters.category} onChange={updateFilter} placeholder="Web Development" />
          </label>
          <label>
            Level
            <select name="level" value={filters.level} onChange={updateFilter}>
              <option value="">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </label>
          <label>
            Sort
            <select name="sort" value={filters.sort} onChange={updateFilter}>
              <option value="-createdAt">Newest</option>
              <option value="createdAt">Oldest</option>
              <option value="price">Price Low to High</option>
              <option value="-price">Price High to Low</option>
            </select>
          </label>
        </div>
      </div>

      {message ? <div className="notice">{message}</div> : null}

      {loading ? (
        <Loading />
      ) : courses.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="course-grid">
          {courses.map((course) => (
            <CourseCard key={course._id} course={course} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {pagination.pages > 1 ? (
        <div className="pagination">
          <button className="button secondary" disabled={pagination.page <= 1} onClick={() => goToPage(pagination.page - 1)}>
            Previous
          </button>
          <span>
            Page {pagination.page} of {pagination.pages}
          </span>
          <button className="button secondary" disabled={pagination.page >= pagination.pages} onClick={() => goToPage(pagination.page + 1)}>
            Next
          </button>
        </div>
      ) : null}
    </section>
  );
}

export default CourseList;

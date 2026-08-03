import { Link } from 'react-router-dom';

function CourseCard({ course, onDelete }) {
  return (
    <article className="course-card">
      <img src={course.image} alt={course.title} className="course-image" />
      <div className="course-card-body">
        <div className="course-card-topline">
          <span className="chip">{course.category}</span>
          <span className="price">${Number(course.price).toFixed(2)}</span>
        </div>
        <h3>{course.title}</h3>
        <p className="card-description">{course.description?.slice(0, 100)}{course.description?.length > 100 ? '…' : ''}</p>
        <p className="muted small">Instructor: {course.instructor}</p>
        <p className="muted small">{course.level} · {course.duration}</p>
        <div className="course-actions">
          <Link to={`/courses/${course._id}`} className="button secondary">
            View
          </Link>
          <Link to={`/courses/${course._id}/edit`} className="button secondary">
            Edit
          </Link>
          <button type="button" className="button danger" onClick={() => onDelete(course._id)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;

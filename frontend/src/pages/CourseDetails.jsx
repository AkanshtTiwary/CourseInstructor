import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCourse } from '../api/courses';

function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    getCourse(id).then(setCourse);
  }, [id]);

  if (!course) {
    return <div className="loading-card">Loading...</div>;
  }

  return (
    <section className="details-layout">
      <img src={course.image} alt={course.title} className="details-image" />
      <div className="panel details-panel">
        <div className="course-card-topline">
          <span className="chip">{course.category}</span>
          <span className="price">${Number(course.price).toFixed(2)}</span>
        </div>
        <h1>{course.title}</h1>
        <p className="muted">Instructor: {course.instructor}</p>
        <p className="muted">{course.level} · {course.duration}</p>
        <p>{course.description}</p>
        <div className="course-actions">
          <Link to={`/courses/${course._id}/edit`} className="button primary">
            Edit Course
          </Link>
          <Link to="/" className="button secondary">
            Back
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CourseDetails;

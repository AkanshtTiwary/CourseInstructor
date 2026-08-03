import { Link } from 'react-router-dom';

function EmptyState() {
  return (
    <div className="empty-state">
      <h3>No courses found</h3>
      <p>Create your first course to see it appear here.</p>
      <Link className="button primary" to="/courses/new">
        Add Course
      </Link>
    </div>
  );
}

export default EmptyState;

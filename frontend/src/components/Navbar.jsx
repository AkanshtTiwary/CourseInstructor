import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-badge">CI</span>
        <span className="brand-text">
          <strong>Course Instructor</strong>
          <small>studio</small>
        </span>
      </Link>
      <nav className="nav-links">
        <NavLink to="/" end>
          Courses
        </NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/courses/new" className="primary-link">
          Add Course
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;

import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

function Layout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-container">
        <Outlet />
      </main>
      <footer className="footer">
        <span>Course Instructor</span>
        <span>Cloudinary-enabled course manager</span>
      </footer>
    </div>
  );
}

export default Layout;

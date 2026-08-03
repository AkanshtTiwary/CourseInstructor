import { useEffect, useState } from 'react';
import { getCourses, getSummary } from '../api/courses';

function Dashboard() {
  const [summary, setSummary] = useState({
    totalCourses: 0,
    totalRevenue: 0,
    averagePrice: 0,
    totalInstructors: 0,
  });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    getSummary().then(setSummary);
    getCourses({ limit: 4 }).then((data) => setRecent(data.courses || []));
  }, []);

  const cards = [
    { label: 'Total Courses', value: summary.totalCourses },
    { label: 'Total Revenue', value: `$${Number(summary.totalRevenue).toFixed(2)}` },
    { label: 'Average Price', value: `$${Number(summary.averagePrice).toFixed(2)}` },
    { label: 'Instructors', value: summary.totalInstructors },
  ];

  return (
    <section className="dashboard-page">
      <div className="dashboard-hero">
        <div className="dashboard-highlight">
          <p className="eyebrow">Overview</p>
          <h1>Keep your catalog feeling curated.</h1>
          <p>Review the health of your offers, spotlight your newest courses, and keep teaching plans moving.</p>
        </div>
        <div className="panel">
          <h2>Recent Courses</h2>
          <div className="recent-list">
            {recent.map((course) => (
              <div key={course._id} className="recent-item">
                <img src={course.image} alt={course.title} />
                <div>
                  <strong>{course.title}</strong>
                  <p className="muted small">{course.instructor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="stats-grid">
        {cards.map((card) => (
          <article key={card.label} className="stat-card">
            <span>{card.label}</span>
            <strong>{card.value}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Dashboard;

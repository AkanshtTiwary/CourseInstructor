import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import CourseList from './pages/CourseList';
import Dashboard from './pages/Dashboard';
import CourseDetails from './pages/CourseDetails';
import CourseEditor from './pages/CourseEditor';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<CourseList />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/courses/new" element={<CourseEditor mode="create" />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/courses/:id/edit" element={<CourseEditor mode="edit" />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;

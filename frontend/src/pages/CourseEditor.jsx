import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CourseForm from '../components/CourseForm';
import Loading from '../components/Loading';
import { createCourse, getCourse, updateCourse } from '../api/courses';

function CourseEditor({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    if (mode === 'edit' && id) {
      getCourse(id).then(setCourse);
    }
  }, [id, mode]);

  async function handleSubmit(formData) {
    try {
      if (mode === 'edit' && id) {
        await updateCourse(id, formData);
        navigate(`/courses/${id}`);
        return;
      }

      const created = await createCourse(formData);
      navigate(`/courses/${created._id}`);
    } catch (error) {
      window.alert(error.response?.data?.message || 'Failed to save course');
    }
  }

  if (mode === 'edit' && !course) {
    return <Loading />;
  }

  return (
    <section>
      <div className="section-header">
        <div>
          <p className="eyebrow">Course Form</p>
          <h1>{mode === 'edit' ? 'Edit Course' : 'Add Course'}</h1>
        </div>
      </div>
      <div className="panel">
        <CourseForm
          initialData={course}
          onSubmit={handleSubmit}
          submitLabel={mode === 'edit' ? 'Update Course' : 'Create Course'}
        />
      </div>
    </section>
  );
}

export default CourseEditor;

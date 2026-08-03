import { useEffect, useMemo, useState } from 'react';

const defaultForm = {
  title: '',
  price: '',
  instructor: '',
  description: '',
  category: 'General',
  duration: '4 weeks',
  level: 'Beginner',
};

function CourseForm({ initialData, onSubmit, submitLabel }) {
  const [form, setForm] = useState(defaultForm);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [errors, setErrors] = useState([]);
  const isEdit = Boolean(initialData?._id);

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || '',
        price: initialData.price ?? '',
        instructor: initialData.instructor || '',
        description: initialData.description || '',
        category: initialData.category || 'General',
        duration: initialData.duration || '4 weeks',
        level: initialData.level || 'Beginner',
      });
      setPreview(initialData.image || '');
    }
  }, [initialData]);

  useEffect(() => {
    if (!file) {
      return undefined;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  const levelOptions = useMemo(() => ['Beginner', 'Intermediate', 'Advanced'], []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleFile(event) {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
      if (!allowedTypes.includes(selectedFile.type)) {
        setErrors(['Only jpg, jpeg, png, and webp files are allowed']);
        return;
      }

      if (selectedFile.size > 5 * 1024 * 1024) {
        setErrors(['Image must be 5MB or smaller']);
        return;
      }
    }

    setErrors([]);
    setFile(selectedFile || null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = [];

    if (!form.title.trim()) validationErrors.push('Title is required');
    if (!form.instructor.trim()) validationErrors.push('Instructor is required');
    if (!form.price || Number(form.price) <= 0) validationErrors.push('Price must be greater than 0');
    if (!form.description.trim() || form.description.trim().length < 30) {
      validationErrors.push('Description must be at least 30 characters');
    }
    if (!isEdit && !file) validationErrors.push('Course image is required');

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    if (file) {
      formData.append('image', file);
    }

    await onSubmit(formData);
  }

  return (
    <form className="course-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Title
          <input name="title" value={form.title} onChange={handleChange} placeholder="Course title" />
        </label>
        <label>
          Price
          <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} placeholder="49.99" />
        </label>
        <label>
          Instructor
          <input name="instructor" value={form.instructor} onChange={handleChange} placeholder="Instructor name" />
        </label>
        <label>
          Category
          <input name="category" value={form.category} onChange={handleChange} placeholder="Web Development" />
        </label>
        <label>
          Duration
          <input name="duration" value={form.duration} onChange={handleChange} placeholder="6 weeks" />
        </label>
        <label>
          Level
          <select name="level" value={form.level} onChange={handleChange}>
            {levelOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Description
        <textarea
          name="description"
          rows="5"
          value={form.description}
          onChange={handleChange}
          placeholder="Write a detailed description of the course..."
        />
      </label>

      <label className="file-input">
        Course Image
        <input name="image" type="file" accept="image/*" onChange={handleFile} />
      </label>

      {preview ? (
        <div className="preview-wrap">
          <img src={preview} alt="Course preview" className="preview-image" />
        </div>
      ) : null}

      {errors.length > 0 ? (
        <div className="error-list">
          {errors.map((error) => (
            <p key={error}>{error}</p>
          ))}
        </div>
      ) : null}

      <button className="button primary" type="submit">
        {submitLabel}
      </button>
    </form>
  );
}

export default CourseForm;

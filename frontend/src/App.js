import { useEffect, useState } from 'react';
import { getAcademics, createAcademic, deleteAcademic, updateAcademic } from './api';

function App() {
  const [academics, setAcademics] = useState([]);
  const [form, setForm] = useState({
    title: '',
    department: '',
    year: '',
    subjects: ''
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchAcademics();
  }, []);

  const fetchAcademics = async () => {
    try {
      const res = await getAcademics();
      setAcademics(res.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title: form.title.trim(),
      department: form.department.trim(),
      year: Number(form.year),
      subjects: form.subjects
        ? form.subjects.split(',').map(s => s.trim()).filter(Boolean)
        : []
    };

    try {
      if (editId) {
        await updateAcademic(editId, payload);
        setEditId(null);
      } else {
        await createAcademic(payload);
      }

      setForm({ title: '', department: '', year: '', subjects: '' });
      fetchAcademics();
    } catch (err) {
      console.error('Save error:', err);
    }
  };

  const handleEdit = (record) => {
    setEditId(record._id);
    setForm({
      title: record.title,
      department: record.department,
      year: record.year,
      subjects: (record.subjects || []).join(', ')
    });
  };

  const handleDelete = async (id) => {
    try {
      await deleteAcademic(id);
      fetchAcademics();
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '650px', margin: 'auto' }}>
      <h1>Academic Records</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="number"
          name="year"
          placeholder="Year"
          value={form.year}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="text"
          name="subjects"
          placeholder="Subjects (comma separated)"
          value={form.subjects}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">
          {editId ? 'Update Academic' : 'Add Academic'}
        </button>
      </form>

      <ul>
        {academics.map(a => (
          <li key={a._id} style={{ marginBottom: '15px' }}>
            <b>{a.title}</b> — {a.department} — {a.year}
            <br />

            {a.subjects && a.subjects.length > 0 && (
              <span>
                <b>Subjects:</b> {a.subjects.join(', ')}
              </span>
            )}

            <div style={{ marginTop: '5px' }}>
              <button onClick={() => handleEdit(a)} style={{ marginRight: '10px' }}>
                Edit
              </button>
              <button onClick={() => handleDelete(a._id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

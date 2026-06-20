import { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  useEffect(() => { fetchTasks(); }, []);

  const fetchTasks = async () => {
    const res = await fetch(`${API_URL}/tasks`);
    setTasks(await res.json());
  };

  const addTask = async () => {
    if (!title.trim()) return;
    await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    setTitle('');
    fetchTasks();
  };

  const toggleDone = async (id, done) => {
    await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !done }),
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE' });
    fetchTasks();
  };

  return (
    <div style={{ maxWidth: 480, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Lista de Tarefas</h1>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Nova tarefa" />
      <button onClick={addTask}>Adicionar</button>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            <span
              style={{ textDecoration: t.done ? 'line-through' : 'none', cursor: 'pointer' }}
              onClick={() => toggleDone(t.id, t.done)}
            >
              {t.title}
            </span>
            <button onClick={() => deleteTask(t.id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
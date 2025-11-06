import { useEffect, useMemo, useState } from 'react';
import './App.css';
import type { Task } from './api/tasks';
import { getTasks, createTask, updateTask, deleteTask, toggleTaskCompleted } from './api/tasks';

type Filter = 'all' | 'active' | 'completed';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [newTitle, setNewTitle] = useState<string>('');
  const [filter, setFilter] = useState<Filter>('all');

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState<string>('');

  useEffect(() => {
    const load = async (): Promise<void> => {
      try {
        setLoading(true);
        setError(null);
        const list = await getTasks();
        setTasks(list);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to load tasks';
        setError(msg);
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  const filteredTasks = useMemo<Task[]>(() => {
    switch (filter) {
      case 'active':
        return tasks.filter((t) => !t.completed);
      case 'completed':
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  async function onAdd(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    try {
      setError(null);
      const created = await createTask({ title });
      setTasks((prev) => [created, ...prev]);
      setNewTitle('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to create task';
      setError(msg);
    }
  }

  async function onToggle(id: number): Promise<void> {
    try {
      setError(null);
      const updated = await toggleTaskCompleted(id);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to toggle task';
      setError(msg);
    }
  }

  function startEdit(task: Task): void {
    setEditingId(task.id);
    setEditingTitle(task.title);
  }

  function cancelEdit(): void {
    setEditingId(null);
    setEditingTitle('');
  }

  async function saveEdit(): Promise<void> {
    const id = editingId;
    const title = editingTitle.trim();
    if (id == null) return;
    if (!title) return cancelEdit();
    try {
      setError(null);
      const updated = await updateTask({ id, title });
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
      cancelEdit();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update task';
      setError(msg);
    }
  }

  async function onDelete(id: number): Promise<void> {
    try {
      setError(null);
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to delete task';
      setError(msg);
    }
  }

  return (
    <div className="page">
      <header className="header">
        <h1 className="title">Tasks</h1>
        <p className="subtitle">A crisp, modern list powered by your API</p>
      </header>

      <section className="controls">
        <form onSubmit={onAdd} className="add-form" aria-label="Add task">
          <input
            type="text"
            placeholder="What needs doing?"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="input"
          />
          <button type="submit" className="btn primary">Add</button>
        </form>

        <div className="filters" role="tablist" aria-label="Filters">
          <button
            className={`chip ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={`chip ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button
            className={`chip ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>
      </section>

      {error && <div className="alert error" role="alert">{error}</div>}
      {loading && <div className="loader">Loading tasks…</div>}

      {!loading && (
        <ul className="task-list">
          {filteredTasks.map((task) => (
            <li key={task.id} className="task-card">
              <label className="task-main">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => void onToggle(task.id)}
                />
                {editingId === task.id ? (
                  <input
                    className="edit-input"
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') void saveEdit();
                      if (e.key === 'Escape') cancelEdit();
                    }}
                    autoFocus
                  />
                ) : (
                  <span className={`task-title ${task.completed ? 'done' : ''}`}>
                    {task.title}
                  </span>
                )}
              </label>

              <div className="task-actions">
                {editingId === task.id ? (
                  <>
                    <button className="btn" onClick={() => void saveEdit()}>Save</button>
                    <button className="btn" onClick={cancelEdit}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="btn" onClick={() => startEdit(task)}>Edit</button>
                    <button className="btn danger" onClick={() => void onDelete(task.id)}>Delete</button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {!loading && tasks.length === 0 && (
        <div className="empty">
          <p>No tasks yet. Add your first one above.</p>
        </div>
      )}
    </div>
  );
}

export default App;

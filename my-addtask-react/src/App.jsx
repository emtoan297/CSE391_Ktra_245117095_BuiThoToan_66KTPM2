import { useEffect, useState } from 'react';
import AddTaskModal from './components/AddTaskModal';
import TaskList from './components/TaskList';
import './App.css';

const STORAGE_KEY = 'addtask-react-tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setTasks(JSON.parse(stored));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      } finally {
        setLoading(false);
      }
      return;
    }

    async function loadData() {
      try {
        const response = await fetch('./data.json');
        if (!response.ok) {
          throw new Error('Unable to load data.json.');
        }
        const data = await response.json();
        const initialTasks = Array.isArray(data) ? data : [];
        setTasks(initialTasks);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTasks));
      } catch (err) {
        setError('Cannot load data. Please check data.json.');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  useEffect(() => {
    if (!loading && !error) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, loading, error]);

  const handleAddTask = (task) => {
    const newTask = {
      id: Date.now(),
      ...task,
    };
    setTasks((previous) => [newTask, ...previous]);
    setShowModal(false);
  };

  return (
    <div className="app-shell">
      <div className="page-container">
        <div className="task-header">
          <div>
            <h1>Task List</h1>
          </div>
          <button className="btn btn-primary btn-add" type="button" onClick={() => setShowModal(true)}>
            + Add Task
          </button>
        </div>

        <div className="task-board">
          {loading ? (
            <div className="task-loading">Loading task list...</div>
          ) : error ? (
            <div className="task-error">{error}</div>
          ) : (
            <TaskList tasks={tasks} />
          )}
        </div>
      </div>

      <AddTaskModal show={showModal} onClose={() => setShowModal(false)} onAdd={handleAddTask} />
    </div>
  );
}

export default App;

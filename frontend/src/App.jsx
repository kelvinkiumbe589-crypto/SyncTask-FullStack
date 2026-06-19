import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);

  // The URL of our Spring Boot API
  const API_URL = 'http://localhost:8080/api/tasks';

  // 1. Fetch tasks from backend when the page loads
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        setTasks(data);
      }
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch tasks from backend:', error);
      setLoading(false);
    }
  };

  // 2. Add a new task
  const addTask = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: input }),
      });
      if (response.ok) {
        const newTask = await response.json();
        setTasks([...tasks, newTask]);
        setInput('');
      }
    } catch (error) {
      console.error('Failed to add task:', error);
    }
  };

  // 3. Toggle task completion (Complete / Incomplete)
  const toggleTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
      });
      if (response.ok) {
        const updatedTask = await response.json();
        // Update the task state in our list
        setTasks(tasks.map(task => task.id === id ? updatedTask : task));
      }
    } catch (error) {
      console.error('Failed to toggle task:', error);
    }
  };

  // 4. Delete a task
  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        // Remove the deleted task from our list state
        setTasks(tasks.filter(task => task.id !== id));
      }
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  return (
    <div className="app-container">
      <div className="todo-card">
        <div className="title-section">
          <h1>SyncTask</h1>
          <p>Spring Boot + React + PostgreSQL</p>
        </div>

        <form onSubmit={addTask} className="input-group">
          <input
            type="text"
            className="todo-input"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="add-btn">
            Add
          </button>
        </form>

        {loading ? (
          <div className="empty-state">
            <p className="empty-text">Connecting to backend...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">✨</div>
            <p className="empty-text">No tasks yet. Enjoy your day!</p>
          </div>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li
                key={task.id}
                className={`task-item ${task.completed ? 'completed' : ''}`}
              >
                <div className="task-left" onClick={() => toggleTask(task.id)}>
                  <div className="checkbox-custom">
                    <div className="checkmark" />
                  </div>
                  <span className="task-text">{task.title}</span>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                  title="Delete Task"
                >
                  {/* Inline Trash SVG Icon */}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;

import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('tasks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch {
      // ignore storage errors
    }
  }, [tasks]);

  const addTask = () => {
    const text = input.trim();
    if (!text) return;
    const newTask = { id: Date.now(), text, completed: false };
    setTasks(prev => [...prev, newTask]);
    setInput("");
  }

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  const remainingCount = tasks.filter(t => !t.completed).length;

  return (
    <>
    <div>
      <h1>Mini Todo App</h1>
      <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="kindly add a task"  
      />
      <button onClick={addTask}>Add task</button>
      <p>Remaining: {remainingCount}</p>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />
              <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                {task.text}
              </span>
            </label>
            <button onClick={() => deleteTask(task.id)} style={{ marginLeft: '8px' }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
      </div> 
      
    </>
  )
}

export default App

import { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Task 1", completed: false }
  ]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("All");

  const addTask = () => {
    if (!text.trim()) return;
    setTasks([{ id: Date.now(), text, completed: false }, ...tasks]);
    setText("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const filtered = tasks.filter(t =>
    filter === "All"
      ? true
      : filter === "Pending"
      ? !t.completed
      : t.completed
  );

  return (
    <div id="center">
      <h2>TODO APP</h2>

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add</button>

      <div>
        {["All", "Pending", "Completed"].map(f => (
          <button key={f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {filtered.map(t => (
        <div
          key={t.id}
          onClick={() => toggleTask(t.id)}
          style={{ cursor: "pointer", marginTop: "5px" }}
        >
          {t.text} {t.completed && "✔"}
        </div>
      ))}
    </div>
  );
}

export default App;
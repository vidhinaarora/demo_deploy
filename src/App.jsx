import { useState } from "react";

function App() {
  const [taskText, setTaskText] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask(event) {
    event.preventDefault();

    const text = taskText.trim();
    if (text === "") return;

    setTasks([...tasks, { id: Date.now(), text, done: false }]);
    setTaskText("");
  }

  function toggleTask(taskId) {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task
      )
    );
  }

  function deleteTask(taskId) {
    setTasks(tasks.filter((task) => task.id !== taskId));
  }

  return (
    <main>
      <h1>My Study Planner</h1>
      <p>Plan your study tasks and keep track of what you finish.</p>

      <form onSubmit={addTask}>
        <input
          value={taskText}
          onChange={(event) => setTaskText(event.target.value)}
          placeholder="What do you need to study?"
          aria-label="Study task"
        />
        <button type="submit">Add task</button>
      </form>

      {tasks.length === 0 ? (
        <p>No tasks yet. Add your first study task above!</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <label>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />
                <span
                  style={{
                    textDecoration: task.done ? "line-through" : "none",
                  }}
                >
                  {task.text}
                </span>
              </label>
              <button type="button" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;
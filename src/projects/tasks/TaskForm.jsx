import { useState } from "react";
import { TASK_CATEGORIES, TASK_PRIORITIES } from "./taskConstants";

// Controlled task creation form evolved from week9-toDoApp & week12-todoList

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Study");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = title.trim();

    if (trimmed === "") {
      setErrorMsg("Please enter a task title before adding.");
      return;
    }
    if (trimmed.length < 2) {
      setErrorMsg("Task title must be at least 2 characters long.");
      return;
    }

    onAddTask({
      title: trimmed,
      category,
      priority,
      dueDate: dueDate || "",
    });

    setTitle("");
    setDueDate("");
    setErrorMsg("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="task-form-grid">
        <label className="cine-field">
          <span>New Task</span>
          <input
            type="text"
            className="input"
            placeholder="e.g. Review React Router NavLink examples..."
            value={title}
            maxLength={120}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errorMsg) setErrorMsg("");
            }}
          />
        </label>

        <label className="cine-field">
          <span>Category</span>
          <select
            className="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {TASK_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="cine-field">
          <span>Priority</span>
          <select
            className="select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            {TASK_PRIORITIES.map((prio) => (
              <option key={prio} value={prio}>
                {prio}
              </option>
            ))}
          </select>
        </label>

        <label className="cine-field">
          <span>Deadline</span>
          <input
            type="date"
            className="input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </label>

        <button type="submit" className="btn btn-primary">
          + Add Task
        </button>
      </div>

      {errorMsg && (
        <p className="task-form-error" role="alert">
          ⚠ {errorMsg}
        </p>
      )}
    </form>
  );
}

export default TaskForm;

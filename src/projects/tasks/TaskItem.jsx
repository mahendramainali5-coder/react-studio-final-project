import { useState } from "react";
import { TASK_CATEGORIES, TASK_PRIORITIES } from "./taskConstants";

const STATUS_LABELS = {
  todo: "To Do",
  doing: "Doing",
  done: "Done",
};

function priorityBadgeClass(priority) {
  if (priority === "High") return "badge badge-rose";
  if (priority === "Medium") return "badge badge-amber";
  return "badge badge-emerald";
}

function TaskItem({
  task,
  isOverdue,
  onToggleComplete,
  onStatusChange,
  onUpdateTask,
  onDeleteTask,
}) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editCategory, setEditCategory] = useState(task.category);
  const [editPriority, setEditPriority] = useState(task.priority);
  const [editDueDate, setEditDueDate] = useState(task.dueDate || "");

  const isCompleted = task.status === "done";

  function handleSave(event) {
    event.preventDefault();
    const trimmed = editTitle.trim();
    if (!trimmed) return;
    onUpdateTask(task.id, {
      title: trimmed,
      category: editCategory,
      priority: editPriority,
      dueDate: editDueDate,
    });
    setEditing(false);
  }

  function handleCancel() {
    setEditTitle(task.title);
    setEditCategory(task.category);
    setEditPriority(task.priority);
    setEditDueDate(task.dueDate || "");
    setEditing(false);
  }

  if (editing) {
    return (
      <form className="task-item" onSubmit={handleSave}>
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div className="task-edit-grid">
            <input
              type="text"
              className="input"
              value={editTitle}
              maxLength={120}
              onChange={(e) => setEditTitle(e.target.value)}
              aria-label="Edit task title"
              autoFocus
            />
            <select
              className="select"
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
              aria-label="Edit category"
            >
              {TASK_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <select
              className="select"
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
              aria-label="Edit priority"
            >
              {TASK_PRIORITIES.map((prio) => (
                <option key={prio} value={prio}>
                  {prio}
                </option>
              ))}
            </select>
            <input
              type="date"
              className="input"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              aria-label="Edit deadline"
            />
          </div>

          <div style={{ display: "flex", gap: "8px" }}>
            <button type="submit" className="btn btn-primary btn-sm">
              Save Changes
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    );
  }

  return (
    <article
      className={`task-item ${isCompleted ? "completed" : ""} ${
        isOverdue ? "overdue" : ""
      }`}
    >
      <div className="task-left">
        <button
          type="button"
          className={`task-checkbox ${isCompleted ? "checked" : ""}`}
          onClick={() => onToggleComplete(task.id)}
          aria-label={
            isCompleted
              ? `Restore "${task.title}" as incomplete`
              : `Mark "${task.title}" as completed`
          }
          title={isCompleted ? "Restore incomplete" : "Complete task"}
        >
          {isCompleted ? "✓" : ""}
        </button>

        <div style={{ minWidth: 0 }}>
          <p className="task-title">{task.title}</p>
          <div className="task-meta">
            <span className="badge badge-violet">{task.category}</span>
            <span className={priorityBadgeClass(task.priority)}>
              {task.priority}
            </span>
            <span className="badge">{STATUS_LABELS[task.status]}</span>
            {task.dueDate && (
              <span className={`badge ${isOverdue ? "badge-rose" : "badge-cyan"}`}>
                {isOverdue ? `Overdue · ${task.dueDate}` : `Due ${task.dueDate}`}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="task-actions">
        <select
          className="select"
          style={{ width: "auto", padding: "5px 10px", fontSize: "0.8rem" }}
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          aria-label={`Change status for ${task.title}`}
        >
          <option value="todo">To Do</option>
          <option value="doing">Doing</option>
          <option value="done">Done</option>
        </select>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => setEditing(true)}
        >
          Edit
        </button>

        <button
          type="button"
          className="btn btn-danger btn-sm"
          onClick={() => onDeleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskItem;

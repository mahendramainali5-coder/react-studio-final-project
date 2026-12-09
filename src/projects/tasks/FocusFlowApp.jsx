import { useState, useEffect } from "react";
import { loadFromStorage, saveToStorage } from "../../utils/storage";
import ProductivityStats from "./ProductivityStats";
import TaskForm from "./TaskForm";
import { TASK_CATEGORIES, TASK_PRIORITIES } from "./taskConstants";
import TaskItem from "./TaskItem";
import "./tasks.css";

// Application Three — FocusFlow (Student Productivity & Task Management)
// Evolved directly from week9-stateInput, week9-toDoApp, week11-localStorage,
// and week12-todoList/src/components/TodoListSimple.jsx.

const PRIORITY_RANK = { High: 1, Medium: 2, Low: 3 };

function createInitialTasks() {
  const today = new Date();
  const plusDays = (days) => {
    const d = new Date(today);
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  };

  return [
    {
      id: "task-init-1",
      title: "React Study — Review useState, useEffect & React Router",
      category: "Study",
      priority: "High",
      status: "done",
      dueDate: plusDays(0),
      createdAt: Date.now() - 3600000 * 6,
      completedAt: new Date().toISOString(),
    },
    {
      id: "task-init-2",
      title: "Add Real Theatrical Movie Posters & Worldwide Live Search",
      category: "Project",
      priority: "High",
      status: "done",
      dueDate: plusDays(0),
      createdAt: Date.now() - 3600000 * 5,
      completedAt: new Date().toISOString(),
    },
    {
      id: "task-init-3",
      title: "Test CineScope Worldwide Pagination & Watchlist Persistence",
      category: "Project",
      priority: "High",
      status: "doing",
      dueDate: plusDays(2),
      createdAt: Date.now() - 3600000 * 4,
      completedAt: null,
    },
    {
      id: "task-init-4",
      title: "Verify TechCart 3×3 Product Grid & KRW Coupon Calculations",
      category: "Lab",
      priority: "Medium",
      status: "doing",
      dueDate: plusDays(2),
      createdAt: Date.now() - 3600000 * 3,
      completedAt: null,
    },
    {
      id: "task-init-5",
      title: "Review Developer Portraits & Final Presentation Slides",
      category: "Project",
      priority: "Medium",
      status: "todo",
      dueDate: plusDays(3),
      createdAt: Date.now() - 3600000 * 2,
      completedAt: null,
    },
    {
      id: "task-init-6",
      title: "Practice 5-Minute Ulsan College Final Project Live Demo",
      category: "Exam",
      priority: "Medium",
      status: "todo",
      dueDate: plusDays(5),
      createdAt: Date.now() - 3600000,
      completedAt: null,
    },
  ];
}

function FocusFlowApp({ notify }) {
  // Persistent tasks via lazy useState + useEffect (week12-todoList pattern)
  const [tasks, setTasks] = useState(() => {
    const saved = loadFromStorage("focusflow_tasks", null);
    return Array.isArray(saved) ? saved : createInitialTasks();
  });

  // Search, Filter, Sort & View Mode
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("list");

  useEffect(() => {
    saveToStorage("focusflow_tasks", tasks);
  }, [tasks]);

  function addTask({ title, category, priority, dueDate }) {
    const newTask = {
      id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title,
      category,
      priority,
      status: "todo",
      dueDate,
      createdAt: Date.now(),
      completedAt: null,
    };

    setTasks((prev) => [newTask, ...prev]);
    notify(`Added task "${title}".`, { type: "success" });
  }

  function toggleComplete(id) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        const nextDone = task.status !== "done";
        return {
          ...task,
          status: nextDone ? "done" : "todo",
          completedAt: nextDone ? new Date().toISOString() : null,
        };
      })
    );
  }

  function changeStatus(id, nextStatus) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: nextStatus,
              completedAt:
                nextStatus === "done"
                  ? task.completedAt || new Date().toISOString()
                  : null,
            }
          : task
      )
    );
  }

  function updateTask(id, updates) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
    notify("Task updated.", { type: "info" });
  }

  function deleteTask(id) {
    const removed = tasks.find((t) => t.id === id);
    if (!removed) return;

    setTasks((prev) => prev.filter((t) => t.id !== id));
    notify(`Deleted "${removed.title}".`, {
      type: "warning",
      duration: 5500,
      actionLabel: "Undo",
      onAction: () => {
        setTasks((prev) => {
          if (prev.some((t) => t.id === removed.id)) return prev;
          return [removed, ...prev];
        });
      },
    });
  }

  function clearCompleted() {
    const completedCount = tasks.filter((t) => t.status === "done").length;
    if (completedCount === 0) return;

    setTasks((prev) => prev.filter((t) => t.status !== "done"));
    notify(`Cleared ${completedCount} completed task${completedCount === 1 ? "" : "s"}.`, {
      type: "info",
    });
  }

  function exportCsv() {
    if (tasks.length === 0) {
      notify("No tasks to export.", { type: "warning" });
      return;
    }

    const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const header = ["ID", "Title", "Category", "Priority", "Status", "Due Date"];
    const rows = tasks.map((t) => [
      escapeCsv(t.id),
      escapeCsv(t.title),
      escapeCsv(t.category),
      escapeCsv(t.priority),
      escapeCsv(t.status),
      escapeCsv(t.dueDate || "None"),
    ]);

    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "focusflow-tasks.csv";
    link.click();
    URL.revokeObjectURL(url);
    notify("Exported tasks to focusflow-tasks.csv.", { type: "success" });
  }

  function resetFilters() {
    setSearch("");
    setStatusFilter("all");
    setCategoryFilter("All");
    setPriorityFilter("All");
    setSortBy("newest");
  }

  const todayStr = new Date().toISOString().slice(0, 10);

  const visibleTasks = tasks
    .filter((task) => {
      const matchesSearch =
        search.trim() === "" ||
        task.title.toLowerCase().includes(search.trim().toLowerCase()) ||
        task.category.toLowerCase().includes(search.trim().toLowerCase());
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && task.status !== "done") ||
        (statusFilter === "completed" && task.status === "done");
      const matchesCategory =
        categoryFilter === "All" || task.category === categoryFilter;
      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
    })
    .sort((a, b) => {
      if (sortBy === "priority") {
        return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      }
      if (sortBy === "deadline") {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }
      return b.createdAt - a.createdAt;
    });

  const completedCount = tasks.filter((t) => t.status === "done").length;

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-emerald">
            Application Three · week9-toDoApp &amp; week12-todoList
          </span>
          <h1>FocusFlow — Student Productivity</h1>
          <p>
            Organize coursework, deadlines, and daily goals with controlled
            inputs, immutable state updates, automatic{" "}
            <code>localStorage</code> persistence, Kanban workflow columns, and
            real-time completion analytics.
          </p>
        </div>
      </section>

      <div className="container">
        <ProductivityStats tasks={tasks} />

        <TaskForm onAddTask={addTask} />

        {/* Filter, Sort & View Controls */}
        <div className="task-toolbar" role="search" aria-label="Filter and sort tasks">
          <div className="task-filters-row">
            <input
              type="text"
              className="input"
              style={{ maxWidth: "240px" }}
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search tasks"
            />

            <select
              className="select"
              style={{ width: "auto" }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by completion status"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>

            <select
              className="select"
              style={{ width: "auto" }}
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
            >
              <option value="All">All Categories</option>
              {TASK_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              className="select"
              style={{ width: "auto" }}
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              aria-label="Filter by priority"
            >
              <option value="All">All Priorities</option>
              {TASK_PRIORITIES.map((prio) => (
                <option key={prio} value={prio}>
                  {prio}
                </option>
              ))}
            </select>

            <select
              className="select"
              style={{ width: "auto" }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort tasks"
            >
              <option value="newest">Sort: Newest</option>
              <option value="priority">Sort: Priority</option>
              <option value="deadline">Sort: Deadline</option>
              <option value="title">Sort: A–Z</option>
            </select>
          </div>

          <div className="task-toolbar-actions">
            <div className="view-toggle" role="group" aria-label="View layout">
              <button
                type="button"
                className={viewMode === "list" ? "active" : ""}
                onClick={() => setViewMode("list")}
              >
                List
              </button>
              <button
                type="button"
                className={viewMode === "board" ? "active" : ""}
                onClick={() => setViewMode("board")}
              >
                Board
              </button>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={exportCsv}
            >
              Export CSV
            </button>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={completedCount === 0}
              onClick={clearCompleted}
            >
              Clear Done ({completedCount})
            </button>
          </div>
        </div>

        {/* Empty / Filtered Empty States */}
        {tasks.length === 0 ? (
          <div className="empty-state">
            <h3>Your FocusFlow Workspace Is Empty</h3>
            <p>
              Add a task above to start tracking your coursework and watch your
              completion progress update automatically.
            </p>
          </div>
        ) : visibleTasks.length === 0 ? (
          <div className="empty-state">
            <h3>No Tasks Match Current Filters</h3>
            <p>
              Adjust your search keyword, status, category, or priority filter
              to see your tasks again.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetFilters}
            >
              Reset Task Filters
            </button>
          </div>
        ) : viewMode === "list" ? (
          <div className="task-list">
            {visibleTasks.map((task) => {
              const isOverdue =
                task.status !== "done" &&
                Boolean(task.dueDate) &&
                task.dueDate < todayStr;
              return (
                <TaskItem
                  key={task.id}
                  task={task}
                  isOverdue={isOverdue}
                  onToggleComplete={toggleComplete}
                  onStatusChange={changeStatus}
                  onUpdateTask={updateTask}
                  onDeleteTask={deleteTask}
                />
              );
            })}
          </div>
        ) : (
          /* To Do / Doing / Done Kanban Board */
          <div className="board-grid" aria-label="Task Kanban Board">
            {[
              { id: "todo", title: "To Do", badge: "badge-cyan" },
              { id: "doing", title: "Doing", badge: "badge-amber" },
              { id: "done", title: "Done", badge: "badge-emerald" },
            ].map((col) => {
              const colTasks = visibleTasks.filter((t) => t.status === col.id);
              return (
                <section key={col.id} className="board-column">
                  <div className="board-column-header">
                    <h2 style={{ fontSize: "1.05rem" }}>{col.title}</h2>
                    <span className={`badge ${col.badge}`}>{colTasks.length}</span>
                  </div>

                  {colTasks.length === 0 ? (
                    <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", padding: "12px 0" }}>
                      No tasks in {col.title}.
                    </p>
                  ) : (
                    colTasks.map((task) => {
                      const isOverdue =
                        task.status !== "done" &&
                        Boolean(task.dueDate) &&
                        task.dueDate < todayStr;
                      return (
                        <article
                          key={task.id}
                          className={`board-card ${isOverdue ? "overdue" : ""}`}
                        >
                          <p
                            style={{
                              fontWeight: 600,
                              fontSize: "0.93rem",
                              textDecoration:
                                task.status === "done" ? "line-through" : "none",
                              color:
                                task.status === "done"
                                  ? "var(--text-muted)"
                                  : "var(--text-primary)",
                            }}
                          >
                            {task.title}
                          </p>
                          <div className="task-meta" style={{ marginTop: 0 }}>
                            <span className="badge badge-violet">{task.category}</span>
                            <span className="badge">{task.priority}</span>
                            {task.dueDate && (
                              <span
                                className={`badge ${
                                  isOverdue ? "badge-rose" : "badge-cyan"
                                }`}
                              >
                                {isOverdue ? `Overdue · ${task.dueDate}` : task.dueDate}
                              </span>
                            )}
                          </div>
                          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                            {col.id !== "todo" && (
                              <button
                                type="button"
                                className="btn btn-ghost btn-sm"
                                onClick={() => changeStatus(task.id, "todo")}
                              >
                                ← To Do
                              </button>
                            )}
                            {col.id !== "doing" && (
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => changeStatus(task.id, "doing")}
                              >
                                Doing
                              </button>
                            )}
                            {col.id !== "done" && (
                              <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={() => changeStatus(task.id, "done")}
                              >
                                ✓ Done
                              </button>
                            )}
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              style={{ marginLeft: "auto" }}
                              onClick={() => deleteTask(task.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </article>
                      );
                    })
                  )}
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default FocusFlowApp;

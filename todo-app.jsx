import { useState, useEffect } from "react";

const CATEGORIES = ["All", "Work", "Personal", "Health", "Learning"];
const PRIORITIES = ["Low", "Medium", "High"];

const PRIORITY_COLORS = {
  Low: "#4ade80",
  Medium: "#facc15",
  High: "#f87171",
};

const initialTasks = [
  { id: 1, text: "Review today's goals", category: "Personal", priority: "High", done: false, date: new Date().toISOString().split("T")[0] },
  { id: 2, text: "Read 20 pages of a dev book", category: "Learning", priority: "Medium", done: false, date: new Date().toISOString().split("T")[0] },
  { id: 3, text: "Morning workout", category: "Health", priority: "Low", done: true, date: new Date().toISOString().split("T")[0] },
];

export default function TodoApp() {
  const [tasks, setTasks] = useState(initialTasks);
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("Personal");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [nextId, setNextId] = useState(4);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, {
      id: nextId,
      text: input.trim(),
      category,
      priority,
      done: false,
      date: new Date().toISOString().split("T")[0],
    }]);
    setNextId(nextId + 1);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filtered = tasks.filter(t => {
    const matchCat = filter === "All" || t.category === filter;
    const matchSearch = t.text.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const done = tasks.filter(t => t.done).length;
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
      fontFamily: "'Georgia', serif",
      padding: "40px 20px",
      color: "#f0ece8",
    }}>
      <div style={{ maxWidth: 620, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 13, letterSpacing: 4, textTransform: "uppercase", color: "#a78bfa", marginBottom: 8 }}>
            Daily Planner
          </div>
          <h1 style={{
            fontSize: 38, fontWeight: "bold", margin: 0,
            background: "linear-gradient(90deg, #e0c3fc, #8ec5fc)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>My Tasks</h1>
          <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 6 }}>{today}</div>
        </div>

        {/* Progress Bar */}
        <div style={{
          background: "rgba(255,255,255,0.07)", borderRadius: 16,
          padding: "16px 20px", marginBottom: 24,
          border: "1px solid rgba(255,255,255,0.1)"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13, color: "#94a3b8" }}>
            <span>{done} of {tasks.length} completed</span>
            <span style={{ color: "#a78bfa", fontWeight: "bold" }}>{progress}%</span>
          </div>
          <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 99, height: 8, overflow: "hidden" }}>
            <div style={{
              width: `${progress}%`, height: "100%", borderRadius: 99,
              background: "linear-gradient(90deg, #a78bfa, #8ec5fc)",
              transition: "width 0.4s ease"
            }} />
          </div>
        </div>

        {/* Add Task */}
        <div style={{
          background: "rgba(255,255,255,0.06)", borderRadius: 16,
          padding: 20, marginBottom: 24,
          border: "1px solid rgba(255,255,255,0.1)"
        }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addTask()}
            placeholder="What needs to be done?"
            style={{
              width: "100%", background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(167,139,250,0.3)", borderRadius: 10,
              padding: "12px 14px", color: "#f0ece8", fontSize: 15,
              outline: "none", boxSizing: "border-box", marginBottom: 12,
              fontFamily: "inherit",
            }}
          />
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              style={{
                flex: 1, minWidth: 120, background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10,
                padding: "10px 12px", color: "#f0ece8", fontSize: 13,
                outline: "none", cursor: "pointer", fontFamily: "inherit"
              }}
            >
              {CATEGORIES.filter(c => c !== "All").map(c => (
                <option key={c} value={c} style={{ background: "#302b63" }}>{c}</option>
              ))}
            </select>
            <select
              value={priority}
              onChange={e => setPriority(e.target.value)}
              style={{
                flex: 1, minWidth: 120, background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10,
                padding: "10px 12px", color: "#f0ece8", fontSize: 13,
                outline: "none", cursor: "pointer", fontFamily: "inherit"
              }}
            >
              {PRIORITIES.map(p => (
                <option key={p} value={p} style={{ background: "#302b63" }}>{p} Priority</option>
              ))}
            </select>
            <button
              onClick={addTask}
              style={{
                background: "linear-gradient(135deg, #a78bfa, #8ec5fc)",
                border: "none", borderRadius: 10, padding: "10px 22px",
                color: "#1e1b4b", fontWeight: "bold", fontSize: 14,
                cursor: "pointer", fontFamily: "inherit", flexShrink: 0
              }}
            >
              + Add
            </button>
          </div>
        </div>

        {/* Search & Filter */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search tasks..."
            style={{
              flex: 1, minWidth: 160, background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10,
              padding: "9px 14px", color: "#f0ece8", fontSize: 13,
              outline: "none", fontFamily: "inherit"
            }}
          />
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {CATEGORIES.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                style={{
                  padding: "8px 14px", borderRadius: 99, fontSize: 12,
                  border: filter === c ? "none" : "1px solid rgba(255,255,255,0.15)",
                  background: filter === c
                    ? "linear-gradient(135deg, #a78bfa, #8ec5fc)"
                    : "rgba(255,255,255,0.05)",
                  color: filter === c ? "#1e1b4b" : "#94a3b8",
                  fontWeight: filter === c ? "bold" : "normal",
                  cursor: "pointer", fontFamily: "inherit"
                }}
              >{c}</button>
            ))}
          </div>
        </div>

        {/* Task List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.length === 0 && (
            <div style={{
              textAlign: "center", padding: 40, color: "#64748b",
              fontSize: 15, fontStyle: "italic"
            }}>
              No tasks here. Add one above ↑
            </div>
          )}
          {filtered.map(task => (
            <div
              key={task.id}
              style={{
                display: "flex", alignItems: "center", gap: 14,
                background: task.done ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.07)",
                border: `1px solid ${task.done ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.12)"}`,
                borderRadius: 14, padding: "14px 16px",
                transition: "all 0.2s ease",
                opacity: task.done ? 0.55 : 1,
              }}
            >
              {/* Checkbox */}
              <div
                onClick={() => toggleTask(task.id)}
                style={{
                  width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                  border: task.done ? "none" : "2px solid rgba(167,139,250,0.5)",
                  background: task.done
                    ? "linear-gradient(135deg, #a78bfa, #8ec5fc)"
                    : "transparent",
                  cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, color: "#1e1b4b", fontWeight: "bold",
                  transition: "all 0.2s ease"
                }}
              >
                {task.done ? "✓" : ""}
              </div>

              {/* Priority dot */}
              <div style={{
                width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
                background: PRIORITY_COLORS[task.priority],
                boxShadow: `0 0 6px ${PRIORITY_COLORS[task.priority]}`
              }} />

              {/* Text */}
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: 15, textDecoration: task.done ? "line-through" : "none",
                  color: task.done ? "#64748b" : "#e2e8f0"
                }}>{task.text}</div>
                <div style={{ fontSize: 11, color: "#64748b", marginTop: 3 }}>
                  {task.category} · {task.priority} priority
                </div>
              </div>

              {/* Delete */}
              <button
                onClick={() => deleteTask(task.id)}
                style={{
                  background: "none", border: "none", color: "#475569",
                  cursor: "pointer", fontSize: 16, padding: "2px 6px",
                  borderRadius: 6, lineHeight: 1,
                  transition: "color 0.2s"
                }}
                onMouseEnter={e => e.target.style.color = "#f87171"}
                onMouseLeave={e => e.target.style.color = "#475569"}
              >✕</button>
            </div>
          ))}
        </div>

        {/* Footer */}
        {tasks.length > 0 && (
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            marginTop: 20, padding: "12px 4px",
            fontSize: 12, color: "#475569", borderTop: "1px solid rgba(255,255,255,0.06)"
          }}>
            <span>{tasks.filter(t => !t.done).length} tasks remaining</span>
            <button
              onClick={() => setTasks(tasks.filter(t => !t.done))}
              style={{
                background: "none", border: "none", color: "#64748b",
                cursor: "pointer", fontSize: 12, fontFamily: "inherit"
              }}
            >Clear completed</button>
          </div>
        )}

      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from "./services/taskService";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const taskData = await getTasks();

      setTasks(Array.isArray(taskData) ? taskData : []);
    } catch (error) {
      console.error("Load tasks error:", error);

      setError(
        error.message ||
          "Unable to load tasks. Check whether the server is running.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreateTask = async (taskData) => {
    try {
      setError("");

      const newTask = await createTask(taskData);

      setTasks((currentTasks) => [newTask, ...currentTasks]);

      return newTask;
    } catch (error) {
      console.error("Create task error:", error);

      setError(error.message || "Unable to create the task.");

      return null;
    }
  };

  const handleUpdateTask = async (taskId, taskData) => {
    try {
      setError("");

      if (!taskId) {
        throw new Error("Task ID is missing.");
      }

      const updatedTask = await updateTask(taskId, taskData);

      setTasks((currentTasks) =>
        currentTasks.map((task) => (task._id === taskId ? updatedTask : task)),
      );

      return updatedTask;
    } catch (error) {
      console.error("Update task error:", error);

      setError(error.message || "Unable to update the task.");

      return null;
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      setError("");

      if (!taskId) {
        throw new Error("Task ID is missing.");
      }

      await deleteTask(taskId);

      setTasks((currentTasks) =>
        currentTasks.filter((task) => task._id !== taskId),
      );
    } catch (error) {
      console.error("Delete task error:", error);

      setError(error.message || "Unable to delete the task.");
    }
  };

  const taskCounts = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;

    return {
      total: tasks.length,
      completed,
      pending: tasks.length - completed,
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (filter === "completed") {
      return tasks.filter((task) => task.completed);
    }

    if (filter === "pending") {
      return tasks.filter((task) => !task.completed);
    }

    return tasks;
  }, [tasks, filter]);

  return (
    <main className="app">
      <div className="container">
        <header className="app-header">
          <p className="eyebrow">Task Tracker</p>

          <h1>Task Tracker</h1>

          <p>Organize your work and monitor your progress.</p>
        </header>

        <TaskForm onCreateTask={handleCreateTask} />

        <section className="dashboard">
          <div>
            <strong>{taskCounts.total}</strong>
            <span>Total</span>
          </div>

          <div>
            <strong>{taskCounts.pending}</strong>
            <span>Pending</span>
          </div>

          <div>
            <strong>{taskCounts.completed}</strong>
            <span>Completed</span>
          </div>
        </section>

        <section className="filter-section">
          <button
            type="button"
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            type="button"
            className={filter === "pending" ? "active" : ""}
            onClick={() => setFilter("pending")}
          >
            Pending
          </button>

          <button
            type="button"
            className={filter === "completed" ? "active" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </section>

        {error && (
          <div className="error-message">
            <span>{error}</span>

            <button type="button" onClick={loadTasks}>
              Try Again
            </button>
          </div>
        )}

        {loading ? (
          <p className="loading-message">Loading tasks...</p>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
          />
        )}
      </div>
    </main>
  );
}

export default App;

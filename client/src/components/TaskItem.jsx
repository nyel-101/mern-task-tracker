import { useState } from "react";

function TaskItem({ task, onUpdateTask, onDeleteTask }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");

  const handleSave = async () => {
    if (!title.trim()) return;

    await onUpdateTask(task._id, {
      title: title.trim(),
      description: description.trim(),
      completed: Boolean(task.completed),
    });

    setEditing(false);
  };

  const handleCancel = () => {
    setTitle(task.title);
    setDescription(task.description || "");
    setEditing(false);
  };

  const handleToggle = async () => {
    await onUpdateTask(task._id, {
      title: task.title,
      description: task.description || "",
      completed: !task.completed,
    });
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.title}"?`,
    );

    if (confirmed) {
      onDeleteTask(task._id);
    }
  };

  if (editing) {
    return (
      <article className="task-card editing">
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={100}
          autoFocus
        />

        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={500}
          rows={3}
        />

        <div className="task-actions">
          <button type="button" className="save-button" onClick={handleSave}>
            Save
          </button>

          <button
            type="button"
            className="cancel-button"
            onClick={handleCancel}
          >
            Cancel
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className={`task-card ${task.completed ? "completed" : ""}`}>
      <div className="task-content">
        <input
          className="task-checkbox"
          type="checkbox"
          checked={Boolean(task.completed)}
          onChange={handleToggle}
          aria-label={`Mark ${task.title} as completed`}
        />

        <div>
          <h3>{task.title}</h3>

          {task.description && <p>{task.description}</p>}

          <small>Created: {new Date(task.createdAt).toLocaleString()}</small>
        </div>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="edit-button"
          onClick={() => setEditing(true)}
        >
          Edit
        </button>

        <button type="button" className="delete-button" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskItem;

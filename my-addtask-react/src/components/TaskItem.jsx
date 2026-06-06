export default function TaskItem({ task }) {
  const priorityClass = task.priority === 'High' ? 'priority-high' : task.priority === 'Low' ? 'priority-low' : 'priority-medium';
  const statusClass = task.status === 'Done' ? 'status-done' : task.status === 'In Progress' ? 'status-progress' : 'status-todo';

  return (
    <div className="task-card">
      <div className="task-card-left">
        <div className="task-label">Task</div>
        <div className="task-title">{task.task}</div>
      </div>

      <div className="task-meta">
        <div className="task-label">Priority</div>
        <div className={`task-priority ${priorityClass}`}>{task.priority}</div>
      </div>

      <div className="task-status-block">
        <span className={`task-status-badge ${statusClass}`}>{task.status}</span>
      </div>

      <div className="task-actions">
        <span className={`status-dot ${statusClass}`} />
        <button type="button" className="icon-button">✎</button>
      </div>
    </div>
  );
}

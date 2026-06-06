import TaskItem from './TaskItem';

export default function TaskList({ tasks }) {
  if (!tasks.length) {
    return <div className="task-empty">No tasks found.</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}

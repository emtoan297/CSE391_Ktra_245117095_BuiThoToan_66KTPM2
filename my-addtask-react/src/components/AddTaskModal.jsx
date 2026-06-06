import { useEffect, useState } from 'react';

export default function AddTaskModal({ show, onClose, onAdd }) {
  const [taskName, setTaskName] = useState('');
  const [priority, setPriority] = useState('High');
  const [error, setError] = useState('');

  useEffect(() => {
    if (show) {
      setTaskName('');
      setPriority('High');
      setError('');
    }
  }, [show]);

  const validate = () => {
    const value = taskName.trim();
    if (!value) {
      return 'Tên Task không được để trống.';
    }
    if (value.length > 100) {
      return 'Tên Task không quá 100 ký tự.';
    }
    return '';
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = validate();
    if (message) {
      setError(message);
      return;
    }
    onAdd({ task: taskName.trim(), priority, status: 'To Do' });
  };

  if (!show) {
    return null;
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-window" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h5>Add Task</h5>
          <button type="button" className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="taskName">Task</label>
            <input
              id="taskName"
              type="text"
              className={`form-control ${error ? 'is-invalid' : ''}`}
              value={taskName}
              placeholder="Type your task here..."
              maxLength={100}
              onChange={(event) => {
                setTaskName(event.target.value);
                if (error) {
                  setError('');
                }
              }}
            />
            {error && <div className="invalid-feedback">{error}</div>}
          </div>

          <div className="form-group">
            <label>Priority</label>
            <div className="priority-group">
              <button
                type="button"
                className={`priority-button ${priority === 'High' ? 'active' : ''} high`}
                onClick={() => setPriority('High')}
              >
                High
              </button>
              <button
                type="button"
                className={`priority-button ${priority === 'Medium' ? 'active' : ''} medium`}
                onClick={() => setPriority('Medium')}
              >
                Medium
              </button>
              <button
                type="button"
                className={`priority-button ${priority === 'Low' ? 'active' : ''} low`}
                onClick={() => setPriority('Low')}
              >
                Low
              </button>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <button type="submit" className="btn btn-submit">
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

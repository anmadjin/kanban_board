import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './TaskDetails.module.css';
import { ITask } from '../../types';

interface ITaskDetailsProps {
  tasks: ITask[];
  onUpdateDescription: (taskId: string, description: string) => void;
}

const TaskDetails: React.FC<ITaskDetailsProps> = ({ tasks, onUpdateDescription }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [task, setTask] = useState<ITask | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [description, setDescription] = useState('');

  useEffect(() => {
    const found = tasks.find(t => t.id === id);
    if (found) {
      setTask(found);
      setDescription(found.description);
    }
  }, [id, tasks]);

  const handleSave = () => {
    if (task) {
      onUpdateDescription(task.id, description);
      setIsEditing(false);
    }
  };

  const handleClose = () => {
    navigate('/');
  };

  if (!task) {
    return <div className={styles.notFound}>Task not found</div>;
  }

  const hasDescription = description && description.trim().length > 0;

  return (
    <div className={styles.details}>
      <div className={styles.detailsContent}>
        <button className={styles.closeBtn} onClick={handleClose}>
          ✕
        </button>

        <h1 className={styles.detailsTitle}>{task.name}</h1>

        <div className={styles.detailsDescription}>
          {isEditing ? (
            <div className={styles.editContainer}>
              <textarea
                className={styles.textarea}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Enter task description..."
              />
              <div className={styles.editButtons}>
                <button className={styles.saveBtn} onClick={handleSave}>
                  Save
                </button>
                <button
                  className={styles.cancelBtn}
                  onClick={() => {
                    setIsEditing(false);
                    setDescription(task.description);
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className={styles.descriptionText}>
                {hasDescription ? description : 'This task has no description'}
              </p>
              <button
                className={styles.editBtn}
                onClick={() => setIsEditing(true)}
              >
                {hasDescription ? 'Edit description' : 'Add description'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;
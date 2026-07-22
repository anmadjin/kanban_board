import React from 'react';
import { Link } from 'react-router-dom';
import styles from './TaskCard.module.css';

interface ITaskCardProps {
  id: string;
  name: string;
}

const TaskCard: React.FC<ITaskCardProps> = ({ id, name }) => {
  return (
    <div className={styles.taskCard}>
      <Link to={`/tasks/${id}`} className={styles.taskLink}>
        <span className={styles.taskName}>{name}</span>
      </Link>
    </div>
  );
};

export default TaskCard;
import React from 'react';
import styles from './Column.module.css';
import TaskCard from '../TaskCard';
import AddCard from '../AddCard';
import { ITask, TColumnId } from '../../types';

interface IColumnProps {
  id: TColumnId;
  title: string;
  tasks: ITask[];
  onAddTask?: (name: string) => void;
  onMoveTask?: (taskId: string) => void;
  availableTasks?: ITask[];
  addDisabled?: boolean;
  isReady?: boolean;
}

const Column: React.FC<IColumnProps> = ({
  id,
  title,
  tasks,
  onAddTask,
  onMoveTask,
  availableTasks = [],
  addDisabled = false,
  isReady = false,
}) => {
  return (
    <section className={`${styles.column} ${styles[`column--${id}`]}`}>
      <h2 className={styles.columnTitle}>{title}</h2>

      <div className={styles.taskListWrapper}>
        <div className={styles.taskList}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              id={task.id}
              name={task.name}
            />
          ))}
        </div>
      </div>

      {id === 'backlog' && onAddTask && (
        <AddCard onAdd={onAddTask} />
      )}

      {isReady && onMoveTask && (
        <AddCard
          onAdd={() => {}}
          disabled={addDisabled || availableTasks.length === 0}
          mode="dropdown"
          options={availableTasks}
          onSelect={onMoveTask}
          buttonText="+ Add card"
        />
      )}
    </section>
  );
};

export default Column;
import React from 'react';
import styles from './Footer.module.css';

interface IFooterProps {
  activeTasks: number;
  finishedTasks: number;
  authorName?: string;
  year?: number;
}

const Footer: React.FC<IFooterProps> = ({
  activeTasks,
  finishedTasks,
  authorName = 'Your Name',
  year = new Date().getFullYear(),
}) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerStats}>
        <span className={styles.footerStat}>
          Active tasks: <strong>{activeTasks}</strong>
        </span>
        <span className={styles.footerStat}>
          Finished tasks: <strong>{finishedTasks}</strong>
        </span>
      </div>
      <div className={styles.footerAuthor}>
        Kanban board by <strong>{authorName}</strong>, {year}
      </div>
    </footer>
  );
};

export default Footer;
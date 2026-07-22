import React, { useState } from 'react';
import styles from './Header.module.css';

interface IHeaderProps {
  username?: string;
}

const Header: React.FC<IHeaderProps> = ({ username = 'User' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.logo}>Awesome Kanban Board</div>

      <div
        className={styles.userArea}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <div className={styles.avatarCircle}>
          <img src="/images/user.png" alt="User avatar" />
        </div>
        <svg
          className={`${styles.arrowIcon} ${isMenuOpen ? styles.arrowUp : ''}`}
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
        >
          <path d="M1.415 0L6 4.585L10.585 0L12 1.415L6 7.415L0 1.415L1.415 0Z" fill="white" />
        </svg>

        {isMenuOpen && (
          <div className={styles.dropdown}>
            <div className={styles.triangle} />
            <ul className={styles.menuList}>
              <li className={styles.menuItem}>Profile</li>
              <li className={styles.menuItem}>Log Out</li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
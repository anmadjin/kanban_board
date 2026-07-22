import React, { useState, useRef, useEffect } from 'react';
import styles from './AddCard.module.css';

interface IAddCardProps {
  onAdd: (name: string) => void;
  disabled?: boolean;
  placeholder?: string;
  buttonText?: string;
  mode?: 'input' | 'dropdown';
  options?: Array<{ id: string; name: string }>;
  onSelect?: (id: string) => void;
}

const AddCard: React.FC<IAddCardProps> = ({
  onAdd,
  disabled = false,
  buttonText = '+ Add card',
  mode = 'input',
  options = [],
  onSelect,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [value, setValue] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isAdding && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isAdding]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = () => {
    if (!value.trim()) return;
    onAdd(value.trim());
    setValue('');
    setIsAdding(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
    if (e.key === 'Escape') {
      setIsAdding(false);
      setValue('');
    }
  };

  const handleSelect = (id: string) => {
    if (onSelect) onSelect(id);
    setIsDropdownOpen(false);
  };

  if (mode === 'dropdown') {
    const hasOptions = options.length > 0;

    if (!isAdding) {
      return (
        <button
          className={`${styles.dropdownBtn} ${disabled ? styles.disabled : ''}`}
          onClick={() => !disabled && setIsAdding(true)}
          disabled={disabled}
        >
          {buttonText}
        </button>
      );
    }

    return (
      <div className={styles.dropdownWrapper} ref={dropdownRef}>
        <div 
          className={styles.dropdownField}
          onClick={() => hasOptions && setIsDropdownOpen(!isDropdownOpen)}
        >
          <span className={styles.dropdownPlaceholder}>
            {hasOptions ? 'Выберите задачу' : 'Нет задач для перемещения'}
          </span>
          <svg
            className={`${styles.dropdownArrow} ${isDropdownOpen ? styles.arrowUp : ''}`}
            width="12"
            height="8"
            viewBox="0 0 12 8"
            fill="none"
          >
            <path d="M1.415 0L6 4.585L10.585 0L12 1.415L6 7.415L0 1.415L1.415 0Z" fill="#5e6c84"/>
          </svg>
        </div>

        {isDropdownOpen && hasOptions && (
          <div className={styles.dropdownMenu}>
            {options.map((option) => (
              <div
                key={option.id}
                className={styles.dropdownItem}
                onClick={() => handleSelect(option.id)}
              >
                {option.name}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }


  if (!isAdding) {
    return (
      <button className={styles.addBtn} onClick={() => setIsAdding(true)}>
        {buttonText}
      </button>
    );
  }


  const hasValue = value.trim().length > 0;

  return (
    <div className={styles.inputWrapper}>
      <div className={styles.inputContainer}>
        <input
          ref={inputRef}
          type="text"
          className={styles.input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div className={styles.inputUnderline} />
      </div>

      <button
        className={`${styles.submitBtn} ${hasValue ? styles.active : ''}`}
        onClick={handleSubmit}
      >
        Submit
      </button>
    </div>
  );
};

export default AddCard;
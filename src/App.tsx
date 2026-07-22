import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import styles from './App.module.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Column from './components/Column';
import TaskDetails from './components/TaskDetails';
import { useLocalStorage } from './hooks/useLocalStorage';
import { mockData } from './data/mock';
import { IColumn, ITask, TColumnId } from './types';
import { generateId } from './utils/helpers';

const App: React.FC = () => {
  const [columns, setColumns] = useLocalStorage<IColumn[]>('kanban-data', mockData);

  const getTasks = (id: TColumnId): ITask[] => {
    return columns.find(c => c.id === id)?.tasks || [];
  };

  const updateColumn = (id: TColumnId, tasks: ITask[]) => {
    setColumns(prev => prev.map(c => (c.id === id ? { ...c, tasks } : c)));
  };

  const getAllTasks = (): ITask[] => {
    return columns.flatMap(c => c.tasks);
  };

  const handleAddTask = (name: string) => {
    if (!name.trim()) return;
    const newTask: ITask = {
      id: generateId(),
      name: name.trim(),
      description: '',
    };
    const backlog = getTasks('backlog');
    updateColumn('backlog', [...backlog, newTask]);
  };

  const handleMoveTask = (fromId: TColumnId, toId: TColumnId, taskId: string) => {
    const fromTasks = getTasks(fromId);
    const toTasks = getTasks(toId);
    const task = fromTasks.find(t => t.id === taskId);
    if (!task) return;

    updateColumn(fromId, fromTasks.filter(t => t.id !== taskId));
    updateColumn(toId, [...toTasks, task]);
  };

  
  const handleUpdateDescription = (taskId: string, description: string) => {
    setColumns(prev =>
      prev.map(col => ({
        ...col,
        tasks: col.tasks.map(t =>
          t.id === taskId ? { ...t, description } : t
        ),
      }))
    );
  };

  return (
    <BrowserRouter>
      <div className={styles.appWrapper}>
        <Header />
        <main className={styles.main}>
          <Routes>
            <Route
              path="/"
              element={
                <div className={styles.board}>
                  <Column
                    id="backlog"
                    title="Backlog"
                    tasks={getTasks('backlog')}
                    onAddTask={handleAddTask}
                  />

                  <Column
                    id="ready"
                    title="Ready"
                    tasks={getTasks('ready')}
                    onMoveTask={(taskId) => handleMoveTask('backlog', 'ready', taskId)}
                    availableTasks={getTasks('backlog')}
                    addDisabled={getTasks('backlog').length === 0}
                    isReady
                  />

                  <Column
                    id="inProgress"
                    title="In progress"
                    tasks={getTasks('inProgress')}
                    onMoveTask={(taskId) => handleMoveTask('ready', 'inProgress', taskId)}
                    availableTasks={getTasks('ready')}
                    addDisabled={getTasks('ready').length === 0}
                    isReady
                  />

                  <Column
                    id="finished"
                    title="Finished"
                    tasks={getTasks('finished')}
                    onMoveTask={(taskId) => handleMoveTask('inProgress', 'finished', taskId)}
                    availableTasks={getTasks('inProgress')}
                    addDisabled={getTasks('inProgress').length === 0}
                    isReady
                  />
                </div>
              }
            />
            <Route
              path="/tasks/:id"
              element={
                <TaskDetails
                  tasks={getAllTasks()}
                  onUpdateDescription={handleUpdateDescription}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer
          activeTasks={getTasks('backlog').length}
          finishedTasks={getTasks('finished').length}
        />
      </div>
    </BrowserRouter>
  );
};

export default App;
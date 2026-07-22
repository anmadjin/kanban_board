import { IColumn } from '../types';

export const mockData: IColumn[] = [
  {
    id: 'backlog',
    title: 'Backlog',
    tasks: [
      { id: '1', name: 'Login page – performance issues', description: '' },
      { id: '2', name: 'Sprint bugfix', description: 'Fix all the bugs' },
    ],
  },
  {
    id: 'ready',
    title: 'Ready',
    tasks: [
      { id: '3', name: 'Shop page – performance issues', description: '' },
      { id: '4', name: 'Checkout bugfix', description: '' },
    ],
  },
  {
    id: 'inProgress',
    title: 'In progress',
    tasks: [
      { id: '5', name: 'Implement login', description: 'Add authentication' },
    ],
  },
  {
    id: 'finished',
    title: 'Finished',
    tasks: [
      { id: '6', name: 'Deploy to Vercel', description: 'Production deployment' },
    ],
  },
];

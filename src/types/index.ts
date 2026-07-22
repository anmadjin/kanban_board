export interface ITask {
  id: string;
  name: string;
  description: string;
}

export type TColumnId = 'backlog' | 'ready' | 'inProgress' | 'finished';

export interface IColumn {
  id: TColumnId;
  title: string;
  tasks: ITask[];
}
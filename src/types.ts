export type ProjectStatus = 'Not Started' | 'In Progress' | 'Done';
export type AspectRatio = 'Original' | '1:1' | '9:16';

export interface Project {
  id: string;
  name: string;
  owner: string;
  status: ProjectStatus;
  imageUrl?: string;
  createdAt: number;
}

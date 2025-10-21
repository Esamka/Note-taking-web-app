export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  archived: boolean;
  createdAt: string; // ISO
  updatedAt: string; // ISO
}

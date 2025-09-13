
export type Role = 'user' | 'model';

export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Message {
  id: string;
  role: Role;
  text: string;
}

export type Role = "admin" | "sub-admin" | "sales" | "viewer";

export interface User {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  role: Role;
  isActive?: boolean;
}

export interface Lead {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  source: string;
  status: string;
  priority: string;
  dealValue: number;
  followUpDate?: string;
  notes?: string;
  assignedTo?: User;
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate?: string;
  assignedTo?: User;
}

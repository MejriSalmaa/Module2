// User roles
export type UserRole = 'talent' | 'client' | 'admin';

// User
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  company?: string;
  avatar?: string;
}

// Navigation item
export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

// Dashboard stat card
export interface StatCard {
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: React.ComponentType<{ className?: string }>;
}

// Task status
export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high';
  assignee?: string;
  dueDate?: string;
  project?: string;
}

// Invoice status
export type InvoiceStatus = 'pending' | 'paid' | 'overdue';

export interface Invoice {
  id: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  issueDate: string;
  dueDate: string;
  client?: string;
  talent?: string;
}

// Project
export interface Project {
  id: string;
  name: string;
  client: string;
  status: 'active' | 'completed' | 'on_hold';
  progress: number;
  budget?: number;
  spent?: number;
}

// Meeting
export interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  participants: string[];
  type: 'kickoff' | 'review' | 'standup' | 'other';
}

// Notification
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  read: boolean;
  createdAt: string;
}

// Availability status
export type AvailabilityStatus = 'available' | 'partial' | 'unavailable';

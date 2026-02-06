import { Task, Invoice, Meeting, Project } from '@/types';

// Mock data for Talent dashboard
export const mockTalentTasks: Task[] = [
  {
    id: '1',
    title: 'Complete API Integration',
    description: 'Integrate payment gateway API',
    status: 'in_progress',
    priority: 'high',
    project: 'E-Commerce Platform',
    dueDate: 'Feb 8',
  },
  {
    id: '2',
    title: 'Design Review',
    description: 'Review UI mockups for dashboard',
    status: 'review',
    priority: 'medium',
    project: 'Analytics Dashboard',
    dueDate: 'Feb 10',
  },
  {
    id: '3',
    title: 'Write Unit Tests',
    description: 'Add tests for auth module',
    status: 'todo',
    priority: 'medium',
    project: 'E-Commerce Platform',
    dueDate: 'Feb 12',
  },
  {
    id: '4',
    title: 'Bug Fix: Login Issue',
    description: 'Fix SSO redirect issue',
    status: 'done',
    priority: 'high',
    project: 'Client Portal',
    dueDate: 'Feb 5',
  },
];

export const mockTalentInvoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2024-001',
    amount: 4500,
    currency: 'USD',
    status: 'paid',
    issueDate: '2024-01-15',
    dueDate: 'Jan 30',
    client: 'TechCorp Inc.',
  },
  {
    id: '2',
    invoiceNumber: 'INV-2024-002',
    amount: 3200,
    currency: 'USD',
    status: 'pending',
    issueDate: '2024-02-01',
    dueDate: 'Feb 15',
    client: 'StartUp Labs',
  },
  {
    id: '3',
    invoiceNumber: 'INV-2024-003',
    amount: 2800,
    currency: 'EUR',
    status: 'pending',
    issueDate: '2024-02-05',
    dueDate: 'Feb 20',
    client: 'Global Solutions',
  },
];

export const mockTalentMeetings: Meeting[] = [
  {
    id: '1',
    title: 'Sprint Planning',
    date: 'Feb 7, 2024',
    time: '10:00 AM',
    participants: ['Sarah M.', 'John D.', 'Alex J.'],
    type: 'standup',
  },
  {
    id: '2',
    title: 'Client Demo',
    date: 'Feb 9, 2024',
    time: '2:00 PM',
    participants: ['Client Team', 'Alex J.'],
    type: 'review',
  },
];

// Mock data for Client dashboard
export const mockClientProjects: Project[] = [
  {
    id: '1',
    name: 'E-Commerce Platform',
    client: 'TechCorp',
    status: 'active',
    progress: 65,
    budget: 50000,
    spent: 32500,
  },
  {
    id: '2',
    name: 'Analytics Dashboard',
    client: 'TechCorp',
    status: 'active',
    progress: 40,
    budget: 25000,
    spent: 10000,
  },
  {
    id: '3',
    name: 'Mobile App',
    client: 'TechCorp',
    status: 'on_hold',
    progress: 20,
    budget: 75000,
    spent: 15000,
  },
];

export const mockClientTalents = [
  { id: '1', name: 'Alex Johnson', role: 'Full-Stack Developer', availability: 'available', hours: 32 },
  { id: '2', name: 'Maria Garcia', role: 'UI/UX Designer', availability: 'partial', hours: 20 },
  { id: '3', name: 'James Wilson', role: 'DevOps Engineer', availability: 'available', hours: 40 },
];

// Mock data for Admin dashboard
export const mockAdminInvoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2024-101',
    amount: 12500,
    currency: 'USD',
    status: 'pending',
    issueDate: '2024-02-01',
    dueDate: 'Feb 15',
    talent: 'Alex Johnson',
    client: 'TechCorp Inc.',
  },
  {
    id: '2',
    invoiceNumber: 'INV-2024-102',
    amount: 8750,
    currency: 'USD',
    status: 'overdue',
    issueDate: '2024-01-15',
    dueDate: 'Jan 30',
    talent: 'Maria Garcia',
    client: 'StartUp Labs',
  },
  {
    id: '3',
    invoiceNumber: 'INV-2024-103',
    amount: 15000,
    currency: 'EUR',
    status: 'paid',
    issueDate: '2024-01-20',
    dueDate: 'Feb 5',
    talent: 'James Wilson',
    client: 'Global Solutions',
  },
  {
    id: '4',
    invoiceNumber: 'INV-2024-104',
    amount: 6200,
    currency: 'USD',
    status: 'pending',
    issueDate: '2024-02-03',
    dueDate: 'Feb 18',
    talent: 'Sarah Chen',
    client: 'TechCorp Inc.',
  },
];

export const mockAdminStats = {
  totalRevenue: 156750,
  pendingInvoices: 24,
  activeClients: 12,
  activeTalents: 28,
  overdueAmount: 18500,
};

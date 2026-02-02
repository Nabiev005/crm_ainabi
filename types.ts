
export enum LeadStatus {
  NEW = 'NEW',
  CONTACTED = 'CONTACTED',
  QUALIFIED = 'QUALIFIED',
  PROPOSAL = 'PROPOSAL',
  NEGOTIATION = 'NEGOTIATION',
  WON = 'WON',
  LOST = 'LOST'
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  value: number;
  status: LeadStatus;
  description: string;
  createdAt: string;
  source: string;
}

export interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High';
  completed: boolean;
  leadId?: string;
}

export interface UserProfile {
  name: string;
  role: string;
  email: string;
  phone: string;
  avatar: string;
}

export interface DashboardStats {
  totalLeads: number;
  totalValue: number;
  conversionRate: number;
  activeDeals: number;
}


import { Lead, LeadStatus, Task } from './types';

export const INITIAL_LEADS: Lead[] = [
  {
    id: '1',
    name: 'Asan Aliev',
    company: 'Skyline Tech',
    email: 'asan@skyline.kg',
    phone: '+996 555 123 456',
    value: 5000,
    status: LeadStatus.NEW,
    description: 'Interested in enterprise cloud solutions.',
    createdAt: '2023-10-25',
    source: 'Referral'
  },
  {
    id: '2',
    name: 'Bermet Sadykova',
    company: 'Silk Road Logistics',
    email: 'bermet@silkroad.kg',
    phone: '+996 700 987 654',
    value: 12000,
    status: LeadStatus.QUALIFIED,
    description: 'Needs a custom logistics tracking platform.',
    createdAt: '2023-11-02',
    source: 'Website'
  },
  {
    id: '3',
    name: 'Janar Bakirov',
    company: 'Nomad Coffee',
    email: 'janar@nomad.kg',
    phone: '+996 777 444 333',
    value: 1500,
    status: LeadStatus.WON,
    description: 'Ordered 10 POS systems.',
    createdAt: '2023-11-10',
    source: 'Ads'
  }
];

export const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Follow up with Asan', dueDate: '2023-11-20', priority: 'High', completed: false, leadId: '1' },
  { id: '2', title: 'Draft proposal for Bermet', dueDate: '2023-11-22', priority: 'Medium', completed: false, leadId: '2' },
  { id: '3', title: 'Sync with dev team', dueDate: '2023-11-19', priority: 'Low', completed: true }
];

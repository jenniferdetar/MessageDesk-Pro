import { MessageTemplate } from './types';

export const INITIAL_TEMPLATES: MessageTemplate[] = [
  {
    id: '1',
    name: 'Welcome New Customer',
    category: 'Onboarding',
    content:
      'Hi {{firstName}}, welcome to {{companyName}}! We\'re thrilled to have you. Reply HELP for assistance or STOP to unsubscribe.',
    variables: ['firstName', 'companyName'],
    tags: ['welcome', 'new-user'],
    createdAt: '2024-01-10',
    updatedAt: '2024-01-10',
  },
  {
    id: '2',
    name: 'Appointment Reminder',
    category: 'Reminders',
    content:
      'Reminder: You have an appointment on {{date}} at {{time}} with {{staffName}}. Reply C to confirm or R to reschedule.',
    variables: ['date', 'time', 'staffName'],
    tags: ['appointment', 'reminder'],
    createdAt: '2024-01-12',
    updatedAt: '2024-01-14',
  },
  {
    id: '3',
    name: 'Flash Sale Announcement',
    category: 'Marketing',
    content:
      '🔥 Flash Sale! Get {{discount}}% off everything at {{storeName}} today only. Shop now: {{link}} Reply STOP to opt out.',
    variables: ['discount', 'storeName', 'link'],
    tags: ['sale', 'promotion', 'flash'],
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  },
  {
    id: '4',
    name: 'Support Ticket Opened',
    category: 'Support',
    content:
      'Your support ticket #{{ticketId}} has been received. Our team will respond within {{responseTime}}. Track status at {{link}}.',
    variables: ['ticketId', 'responseTime', 'link'],
    tags: ['support', 'ticket'],
    createdAt: '2024-01-16',
    updatedAt: '2024-01-16',
  },
  {
    id: '5',
    name: 'Order Shipped',
    category: 'General',
    content:
      'Great news, {{firstName}}! Your order #{{orderId}} has shipped. Track it here: {{trackingLink}}. Expected delivery: {{deliveryDate}}.',
    variables: ['firstName', 'orderId', 'trackingLink', 'deliveryDate'],
    tags: ['order', 'shipping'],
    createdAt: '2024-01-17',
    updatedAt: '2024-01-17',
  },
  {
    id: '6',
    name: 'Follow-Up After Demo',
    category: 'Sales',
    content:
      'Hi {{firstName}}, thanks for joining our demo today! Ready to get started with {{productName}}? Reply YES and we\'ll send you a proposal.',
    variables: ['firstName', 'productName'],
    tags: ['follow-up', 'demo', 'sales'],
    createdAt: '2024-01-18',
    updatedAt: '2024-01-18',
  },
  {
    id: '7',
    name: 'Payment Due Reminder',
    category: 'Reminders',
    content:
      'Hi {{firstName}}, your payment of {{amount}} is due on {{dueDate}}. Pay now at {{paymentLink}} to avoid late fees.',
    variables: ['firstName', 'amount', 'dueDate', 'paymentLink'],
    tags: ['payment', 'billing'],
    createdAt: '2024-01-19',
    updatedAt: '2024-01-19',
  },
  {
    id: '8',
    name: 'Re-engagement Campaign',
    category: 'Marketing',
    content:
      'We miss you, {{firstName}}! It\'s been a while. Come back and enjoy {{offer}} just for you. Valid until {{expiry}}. Reply STOP to opt out.',
    variables: ['firstName', 'offer', 'expiry'],
    tags: ['re-engagement', 'win-back'],
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20',
  },
];

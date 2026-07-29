// ============================================
// WorkNear Mock Data & State Management
// ============================================

const AppState = {
  currentUser: null,
  currentRole: 'customer', // 'customer', 'worker', 'admin'
  currentPage: 'welcome',
  theme: localStorage.getItem('wn-theme') || 'light',
  textSize: localStorage.getItem('wn-text-size') || 'normal',
  contrast: localStorage.getItem('wn-contrast') || 'normal',
  language: 'en',
  notifications: [],
  listeners: [],

  set(key, value) {
    this[key] = value;
    this.notify(key, value);
  },

  subscribe(fn) {
    this.listeners.push(fn);
    return () => { this.listeners = this.listeners.filter(l => l !== fn); };
  },

  notify(key, value) {
    this.listeners.forEach(fn => fn(key, value));
  }
};

// ---- Mock Users ----
const MockUsers = {
  customer: {
    id: 'cust_001',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91 98765 43210',
    avatar: null,
    initials: 'RK',
    role: 'customer',
    address: '42, MG Road, Bengaluru, Karnataka 560001',
    wallet: 2450,
    tasks_completed: 23,
    favorites: ['wrk_001', 'wrk_003'],
    family: ['Priya Kumar', 'Arjun Kumar'],
    joined: '2024-08-15'
  },
  worker: {
    id: 'wrk_001',
    name: 'Suresh Patel',
    email: 'suresh.patel@email.com',
    phone: '+91 87654 32109',
    avatar: null,
    initials: 'SP',
    role: 'worker',
    address: '15, Jayanagar, Bengaluru, Karnataka 560041',
    verified: true,
    rating: 4.8,
    totalRatings: 156,
    completedTasks: 312,
    experience: '3 years',
    skills: ['Grocery Shopping', 'Medicine Pickup', 'Bill Payment', 'Queue Standing'],
    languages: ['Hindi', 'English', 'Kannada'],
    availability: true,
    earnings: { today: 1850, week: 12400, month: 48600, total: 245000 },
    wallet: 12400,
    aadhaar: 'XXXX XXXX 4532',
    pan: 'XXXXX1234X',
    policeVerified: true,
    bankDetails: { bank: 'SBI', account: 'XXXX4567', ifsc: 'SBIN0001234' },
    performanceScore: 94,
    joined: '2023-03-20'
  },
  admin: {
    id: 'admin_001',
    name: 'Vikram Singh',
    email: 'admin@worknear.com',
    phone: '+91 99999 00000',
    avatar: null,
    initials: 'VS',
    role: 'admin'
  }
};

// ---- Mock Workers ----
const MockWorkers = [
  {
    id: 'wrk_001', name: 'Suresh Patel', initials: 'SP', rating: 4.8, totalRatings: 156,
    completedTasks: 312, experience: '3 years', distance: '1.2 km', eta: '8 min',
    skills: ['Grocery', 'Medicine', 'Bills'], languages: ['Hindi', 'English', 'Kannada'],
    verified: true, available: true, price: 250, online: true
  },
  {
    id: 'wrk_002', name: 'Anita Sharma', initials: 'AS', rating: 4.9, totalRatings: 203,
    completedTasks: 428, experience: '4 years', distance: '1.8 km', eta: '12 min',
    skills: ['Cooking', 'Cleaning', 'Hospital'], languages: ['Hindi', 'English'],
    verified: true, available: true, price: 300, online: true
  },
  {
    id: 'wrk_003', name: 'Ramesh Gupta', initials: 'RG', rating: 4.7, totalRatings: 98,
    completedTasks: 187, experience: '2 years', distance: '2.4 km', eta: '15 min',
    skills: ['Luggage', 'Queue', 'Document'], languages: ['Hindi', 'English', 'Tamil'],
    verified: true, available: true, price: 200, online: true
  },
  {
    id: 'wrk_004', name: 'Priya Nair', initials: 'PN', rating: 4.6, totalRatings: 72,
    completedTasks: 134, experience: '1.5 years', distance: '3.1 km', eta: '18 min',
    skills: ['Pet Walking', 'Cooking', 'Cleaning'], languages: ['Hindi', 'English', 'Malayalam'],
    verified: true, available: false, price: 280, online: false
  },
  {
    id: 'wrk_005', name: 'Mohammed Ali', initials: 'MA', rating: 4.9, totalRatings: 284,
    completedTasks: 567, experience: '5 years', distance: '0.8 km', eta: '5 min',
    skills: ['Grocery', 'Medicine', 'Bills', 'Queue'], languages: ['Hindi', 'English', 'Urdu'],
    verified: true, available: true, price: 350, online: true
  }
];

// ---- Services ----
const Services = [
  { id: 'grocery', name: 'Grocery Shopping', icon: '🛒', color: '#22C55E', bgColor: '#DCFCE7' },
  { id: 'medicine', name: 'Medicine Pickup', icon: '💊', color: '#EF4444', bgColor: '#FEE2E2' },
  { id: 'cleaning', name: 'House Cleaning', icon: '🧹', color: '#3B82F6', bgColor: '#DBEAFE' },
  { id: 'cooking', name: 'Cooking', icon: '👨‍🍳', color: '#F59E0B', bgColor: '#FEF3C7' },
  { id: 'hospital', name: 'Hospital Help', icon: '🏥', color: '#EC4899', bgColor: '#FCE7F3' },
  { id: 'bills', name: 'Bill Payment', icon: '📄', color: '#8B5CF6', bgColor: '#EDE9FE' },
  { id: 'queue', name: 'Queue Standing', icon: '🧍', color: '#14B8A6', bgColor: '#CCFBF1' },
  { id: 'pet', name: 'Pet Walking', icon: '🐕', color: '#F97316', bgColor: '#FFEDD5' },
  { id: 'luggage', name: 'Luggage Moving', icon: '📦', color: '#6366F1', bgColor: '#E0E7FF' },
  { id: 'document', name: 'Doc Delivery', icon: '📋', color: '#0EA5E9', bgColor: '#E0F2FE' },
  { id: 'elderly', name: 'Elderly Care', icon: '👴', color: '#D946EF', bgColor: '#FAE8FF' },
  { id: 'other', name: 'Other Tasks', icon: '✨', color: '#64748B', bgColor: '#F1F5F9' }
];

// ---- Notifications ----
const MockNotifications = [
  {
    id: 'n1', type: 'task_accepted', icon: '✅', iconBg: '#DCFCE7',
    title: 'Task Accepted', text: 'Suresh Patel accepted your grocery shopping task',
    time: '2 min ago', read: false, category: 'task'
  },
  {
    id: 'n2', type: 'worker_arriving', icon: '🚶', iconBg: '#DBEAFE',
    title: 'Worker On The Way', text: 'Suresh is arriving in 8 minutes',
    time: '5 min ago', read: false, category: 'task'
  },
  {
    id: 'n3', type: 'payment_success', icon: '💳', iconBg: '#DCFCE7',
    title: 'Payment Successful', text: '₹350 paid for house cleaning task',
    time: '1 hour ago', read: true, category: 'payment'
  },
  {
    id: 'n4', type: 'document_approved', icon: '📋', iconBg: '#EDE9FE',
    title: 'Document Verified', text: 'Your Aadhaar card has been verified successfully',
    time: '3 hours ago', read: true, category: 'account'
  },
  {
    id: 'n5', type: 'task_completed', icon: '🎉', iconBg: '#FEF3C7',
    title: 'Task Completed', text: 'Medicine pickup task completed. Rate your experience!',
    time: '5 hours ago', read: true, category: 'task'
  },
  {
    id: 'n6', type: 'promo', icon: '🎁', iconBg: '#FCE7F3',
    title: 'Special Offer!', text: 'Get 20% off on your next task. Use code WORK20',
    time: '1 day ago', read: true, category: 'promo'
  }
];

// ---- Worker Jobs ----
const MockJobs = [
  {
    id: 'job_001', title: 'Grocery Shopping', customer: 'Rajesh Kumar',
    customerInitials: 'RK', location: 'MG Road, Bengaluru', distance: '1.2 km',
    time: '10:30 AM', date: 'Today', price: 350, urgency: 'normal', status: 'pending',
    description: 'Need to buy weekly groceries from BigBasket store nearby.',
    items: ['Vegetables', 'Fruits', 'Milk', 'Bread']
  },
  {
    id: 'job_002', title: 'Medicine Pickup', customer: 'Priya Mehta',
    customerInitials: 'PM', location: 'Jayanagar, Bengaluru', distance: '2.1 km',
    time: '11:00 AM', date: 'Today', price: 200, urgency: 'urgent', status: 'pending',
    description: 'Pick up prescription medicines from Apollo Pharmacy.'
  },
  {
    id: 'job_003', title: 'Bill Payment', customer: 'Amit Verma',
    customerInitials: 'AV', location: 'Koramangala, Bengaluru', distance: '3.5 km',
    time: '2:00 PM', date: 'Today', price: 150, urgency: 'normal', status: 'completed',
    description: 'Pay electricity bill at BESCOM office.'
  },
  {
    id: 'job_004', title: 'Hospital Assistance', customer: 'Lakshmi Devi',
    customerInitials: 'LD', location: 'HSR Layout, Bengaluru', distance: '4.2 km',
    time: '3:30 PM', date: 'Tomorrow', price: 500, urgency: 'urgent', status: 'pending',
    description: 'Accompany elderly person to Manipal Hospital for routine checkup.'
  }
];

// ---- Admin Stats ----
const AdminStats = {
  totalCustomers: 12458,
  verifiedWorkers: 3267,
  pendingVerification: 142,
  completedTasks: 89432,
  revenue: 2845600,
  dailyEarnings: 124500,
  fraudReports: 23,
  disputes: 17,
  avgRating: 4.7,
  activeUsers: 4521,
  monthlyGrowth: 12.4,
  weeklyTasks: [320, 410, 380, 450, 520, 490, 560]
};

// ---- Pending Verifications ----
const PendingVerifications = [
  {
    id: 'v1', name: 'Deepak Kumar', initials: 'DK', phone: '+91 98765 11111',
    submittedDate: '2024-01-15', documents: ['Aadhaar', 'PAN', 'Police Cert'],
    status: 'pending', skills: ['Cleaning', 'Cooking']
  },
  {
    id: 'v2', name: 'Meena Singh', initials: 'MS', phone: '+91 98765 22222',
    submittedDate: '2024-01-14', documents: ['Aadhaar', 'PAN'],
    status: 'pending', skills: ['Grocery', 'Medicine']
  },
  {
    id: 'v3', name: 'Ravi Shankar', initials: 'RS', phone: '+91 98765 33333',
    submittedDate: '2024-01-13', documents: ['Aadhaar', 'PAN', 'Police Cert', 'Selfie'],
    status: 'pending', skills: ['Luggage', 'Queue']
  }
];

// ---- Transactions ----
const MockTransactions = [
  { id: 't1', name: 'Grocery Shopping', type: 'debit', amount: 350, date: 'Today, 10:30 AM', icon: '🛒', iconBg: '#DCFCE7' },
  { id: 't2', name: 'Wallet Top-up', type: 'credit', amount: 2000, date: 'Today, 9:00 AM', icon: '💰', iconBg: '#DBEAFE' },
  { id: 't3', name: 'Medicine Pickup', type: 'debit', amount: 200, date: 'Yesterday', icon: '💊', iconBg: '#FEE2E2' },
  { id: 't4', name: 'House Cleaning', type: 'debit', amount: 450, date: 'Yesterday', icon: '🧹', iconBg: '#DBEAFE' },
  { id: 't5', name: 'Refund - Cancelled', type: 'credit', amount: 150, date: '2 days ago', icon: '↩️', iconBg: '#FEF3C7' },
  { id: 't6', name: 'Bill Payment', type: 'debit', amount: 180, date: '3 days ago', icon: '📄', iconBg: '#EDE9FE' }
];

// ---- Chat Messages ----
const MockChatMessages = [
  { id: 'm1', sender: 'worker', text: 'Hello! I have accepted your task. On my way now.', time: '10:30 AM' },
  { id: 'm2', sender: 'customer', text: 'Great! How long will it take?', time: '10:31 AM' },
  { id: 'm3', sender: 'worker', text: 'I should be there in about 8 minutes. Traffic is light today.', time: '10:32 AM' },
  { id: 'm4', sender: 'customer', text: 'Perfect, I will keep the grocery list ready.', time: '10:33 AM' },
  { id: 'm5', sender: 'worker', text: 'Sounds good! Also, do you have any specific brand preferences?', time: '10:34 AM' }
];

const AIChatMessages = [
  { id: 'ai1', sender: 'ai', text: 'Hello! I\'m your WorkNear AI Assistant 🤖. How can I help you today?', time: 'Now' },
];

// Export for module usage
if (typeof window !== 'undefined') {
  window.AppState = AppState;
  window.MockUsers = MockUsers;
  window.MockWorkers = MockWorkers;
  window.Services = Services;
  window.MockNotifications = MockNotifications;
  window.MockJobs = MockJobs;
  window.AdminStats = AdminStats;
  window.PendingVerifications = PendingVerifications;
  window.MockTransactions = MockTransactions;
  window.MockChatMessages = MockChatMessages;
  window.AIChatMessages = AIChatMessages;
}

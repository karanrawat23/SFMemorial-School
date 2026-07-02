import {
  BookOpen,
  Calendar,
  CreditCard,
  FileText,
  GraduationCap,
  Home,
  LayoutDashboard,
  Megaphone,
} from 'lucide-react';

export const adminNavItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: GraduationCap, label: 'Teachers', path: '/admin/teachers' },
  { icon: Calendar, label: 'Attendance', path: '/admin/attendance' },
  { icon: CreditCard, label: 'Fees', path: '/admin/fees' },
  { icon: Megaphone, label: 'Notices', path: '/admin/notices' },
];

export const studentNavItems = [
  { icon: Home, label: 'Overview', sectionId: 'student-overview' },
  { icon: Calendar, label: 'Attendance', sectionId: 'attendance-section' },
  { icon: CreditCard, label: 'Fees', sectionId: 'fees-section' },
  { icon: FileText, label: 'Results', sectionId: 'results-section' },
  { icon: BookOpen, label: 'Documents', sectionId: 'documents-section' },
];

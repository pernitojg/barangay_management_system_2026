import { LayoutDashboard, UsersRound, House, FileText, MessageSquareWarning, Megaphone, ChartNoAxesCombined, Settings, LogOut } from 'lucide-react';
export const navigation = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Residents', path: '/residents', icon: UsersRound },
  { label: 'Households', path: '/households', icon: House },
  { label: 'Document Requests', path: '/documents', icon: FileText },
  { label: 'Complaints', path: '/complaints', icon: MessageSquareWarning },
  { label: 'Announcements', path: '/announcements', icon: Megaphone },
  { label: 'Reports', path: '/reports', icon: ChartNoAxesCombined },
  { label: 'Settings', path: '/settings', icon: Settings },
];

/**
 * Static data for Sidebar component
 */

import type { NavItem } from './type';
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Settings as SettingsIcon,
  Tag,
  FileBarChart,
  ShoppingBag,
} from 'lucide-react';

export const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { id: 'order', label: 'Order', path: '/order', icon: ShoppingCart },
  { id: 'partners', label: 'Partners', path: '/partners', icon: Users },
  { id: 'reports', label: 'Reports', path: '/reports', icon: FileBarChart },
  { id: 'leads', label: 'Leads', path: '/leads', icon: ShoppingBag },
  { id: 'source-tags', label: 'Source Tag', path: '/source-tags', icon: Tag },
  { id: 'settings', label: 'Settings', path: '/settings', icon: SettingsIcon },
];

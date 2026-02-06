import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useRole } from '@/context/RoleContext';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Calendar,
  Clock,
  FileText,
  MessageSquare,
  Users,
  Briefcase,
  Receipt,
  Upload,
  FolderOpen,
  ClipboardList,
  UserCheck,
  UserMinus,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { NavItem, UserRole } from '@/types';

interface AppSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const talentNavItems: NavItem[] = [
  { label: 'Dashboard', href: '/talent', icon: LayoutDashboard },
  { label: 'Availability', href: '/talent/availability', icon: Calendar },
  { label: 'Time Tracking', href: '/talent/time-tracking', icon: Clock },
  { label: 'Tasks', href: '/talent/tasks', icon: ClipboardList },
  { label: 'Invoices', href: '/talent/invoices', icon: FileText },
  { label: 'Messages', href: '/talent/messages', icon: MessageSquare },
];

const clientNavItems: NavItem[] = [
  { label: 'Dashboard', href: '/client', icon: LayoutDashboard },
  { label: 'Talents', href: '/client/talents', icon: Users },
  { label: 'Projects', href: '/client/projects', icon: Briefcase },
  { label: 'Task Board', href: '/client/tasks', icon: ClipboardList },
  { label: 'Onboarding', href: '/client/onboarding', icon: UserCheck },
  { label: 'Messages', href: '/client/messages', icon: MessageSquare },
];

const adminNavItems: NavItem[] = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Invoices', href: '/admin/invoices', icon: Receipt },
  { label: 'OCR Processing', href: '/admin/ocr', icon: Upload },
  { label: 'Clients', href: '/admin/clients', icon: Users },
  { label: 'Talents', href: '/admin/talents', icon: Briefcase },
  { label: 'Documents', href: '/admin/documents', icon: FolderOpen },
];

const navItemsByRole: Record<UserRole, NavItem[]> = {
  talent: talentNavItems,
  client: clientNavItems,
  admin: adminNavItems,
};

export const AppSidebar: React.FC<AppSidebarProps> = ({ collapsed, onToggle }) => {
  const { role } = useRole();
  const location = useLocation();
  const navItems = navItemsByRole[role];

  const roleLabels: Record<UserRole, string> = {
    talent: 'Talent Portal',
    client: 'Client Portal',
    admin: 'Admin Console',
  };

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-sidebar text-sidebar-foreground transition-all duration-300 flex flex-col',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo / Brand */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
              <span className="text-sm font-bold text-sidebar-primary-foreground">TP</span>
            </div>
            <span className="font-semibold">{roleLabels[role]}</span>
          </div>
        )}
        {collapsed && (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary mx-auto">
            <span className="text-sm font-bold text-sidebar-primary-foreground">TP</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 scrollbar-thin">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            const Icon = item.icon;

            return (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : 'text-sidebar-muted hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                  {!collapsed && item.badge && (
                    <span className="ml-auto flex h-5 min-w-[20px] items-center justify-center rounded-full bg-sidebar-primary px-1.5 text-xs text-sidebar-primary-foreground">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Settings link */}
      <div className="border-t border-sidebar-border p-3">
        <NavLink
          to={`/${role}/settings`}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
            'text-sidebar-muted hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
          )}
          title={collapsed ? 'Settings' : undefined}
        >
          <Settings className="h-5 w-5 flex-shrink-0" />
          {!collapsed && <span>Settings</span>}
        </NavLink>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 flex h-6 w-6 items-center justify-center rounded-full border border-sidebar-border bg-sidebar text-sidebar-foreground shadow-sm hover:bg-sidebar-accent"
      >
        {collapsed ? (
          <ChevronRight className="h-3 w-3" />
        ) : (
          <ChevronLeft className="h-3 w-3" />
        )}
      </button>
    </aside>
  );
};

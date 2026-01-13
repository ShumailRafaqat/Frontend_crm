// src/components/layout/Sidebar.tsx
import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  UserPlus,
  Users,
  ChevronLeft,
  ChevronRight,
  Building2,
  LogOut,
  Briefcase,
  Megaphone,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const currentCampaignName = user?.selectedCampaign?.name || 'No Campaign Selected';

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Megaphone, label: 'Campaigns', path: '/campaigns' },
    { icon: UserPlus, label: 'Add Employee', path: '/dashboard/hr/employees/new' },
    { icon: Users, label: 'Employees', path: '/dashboard/hr/employees' },
    { icon: Briefcase, label: 'Recruitment', path: '/dashboard/hr/recruitment' },
  ];

  return (
    <aside className={cn(
      'fixed left-0 top-0 z-40 h-screen bg-background border-r border-border shadow-lg transition-all duration-300',
      collapsed ? 'w-16' : 'w-64'
    )}>
      <div className="flex h-16 items-center justify-center border-b border-border bg-card px-4">
        <div className={cn('flex items-center gap-3', collapsed && 'gap-0')}>
          <Building2 className="h-8 w-8 text-primary" />
          {!collapsed && (
            <div>
              <h1 className="text-lg font-bold">BPO Manager</h1>
              <Badge variant="secondary" className="text-xs">
                {currentCampaignName}
              </Badge>
            </div>
          )}
        </div>
      </div>

      <nav className="flex flex-col gap-1 p-3 mt-4">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all',
                'hover:bg-primary/10',
                isActive ? 'bg-primary text-white' : 'text-muted-foreground',
                collapsed && 'justify-center'
              )}
            >
              <item.icon className="h-5 w-5" />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <button className={cn(
            'absolute bottom-6 left-4 right-4 flex items-center gap-3 rounded-lg px-3 py-3 text-destructive hover:bg-destructive/10',
            collapsed && 'justify-center'
          )}>
            <LogOut className="h-5 w-5" />
            {!collapsed && 'Logout'}
          </button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Logout</AlertDialogTitle>
            <AlertDialogDescription>Are you sure you want to log out?</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={logout}>Logout</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 h-8 w-8 rounded-full bg-card border flex items-center justify-center shadow"
      >
        {collapsed ? <ChevronRight /> : <ChevronLeft />}
      </button>
    </aside>
  );
}
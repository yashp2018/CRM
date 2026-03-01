import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  Users,
  Phone,
  FileSpreadsheet,
  BarChart3,
  CreditCard,
  Upload,
  LogOut,
  Shield,
} from 'lucide-react';
import { NavLink } from '@/components/NavLink';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';

const navItems = {
  admin: [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
    { title: 'Users', url: '/users', icon: Users },
    { title: 'Loan Types', url: '/loan-types', icon: CreditCard },
    { title: 'Customers', url: '/customers', icon: FileSpreadsheet },
    { title: 'Upload Excel', url: '/upload', icon: Upload },
    { title: 'Call Logs', url: '/call-logs', icon: Phone },
    { title: 'Reports', url: '/reports', icon: BarChart3 },
  ],
  manager: [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
    { title: 'Customers', url: '/customers', icon: FileSpreadsheet },
    { title: 'Upload Excel', url: '/upload', icon: Upload },
    { title: 'Reports', url: '/reports', icon: BarChart3 },
  ],
  staff: [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
    { title: 'My Customers', url: '/call-interface', icon: Phone },
    { title: 'Call Logs', url: '/call-logs', icon: FileSpreadsheet },
  ],
};

export function AppSidebar() {
  const { user, logout } = useAuth();
  if (!user) return null;

  const items = navItems[user.role] || [];

  return (
    <Sidebar className="sidebar-gradient border-r-0">
      <div className="p-4 pb-2">
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary/20">
            <Shield className="h-5 w-5 text-sidebar-primary" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-sidebar-accent-foreground tracking-wide">
              Smart Loan CRM
            </h2>
            <p className="text-[10px] uppercase tracking-widest text-sidebar-foreground/60">
              {user.role} Panel
            </p>
          </div>
        </div>
      </div>

      <SidebarContent className="px-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/40 text-[10px] uppercase tracking-widest px-4">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-sidebar-foreground transition-all hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <div className="rounded-lg bg-sidebar-accent/50 p-3">
          <p className="text-xs font-medium text-sidebar-accent-foreground truncate">
            {user.name}
          </p>
          <p className="text-[10px] text-sidebar-foreground/60 truncate">{user.email}</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={logout}
          className="mt-2 w-full justify-start gap-2 text-sidebar-foreground/60 hover:text-sidebar-accent-foreground hover:bg-sidebar-accent"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}

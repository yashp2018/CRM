import { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { Menu, Coffee, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { startBreak, endBreak } from '@/services/api';
import { toast } from 'sonner';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useAuth();
  const [onBreak, setOnBreak] = useState(false);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const handleBreak = async () => {
    try {
      if (onBreak) {
        await endBreak();
        toast.success('Break ended');
        setOnBreak(false);
      } else {
        await startBreak();
        toast.success('Break started');
        setOnBreak(true);
      }
    } catch (error) {
      toast.error('Failed to toggle break');
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <main className="flex-1 flex flex-col min-h-screen">
          <header className="h-14 border-b bg-card/80 backdrop-blur-sm flex items-center px-4 gap-4 sticky top-0 z-30">
            <SidebarTrigger>
              <Menu className="h-5 w-5 text-muted-foreground" />
            </SidebarTrigger>
            {user?.role === 'staff' && (
              <div className="ml-auto">
                <Button
                  onClick={handleBreak}
                  variant={onBreak ? 'default' : 'outline'}
                  size="sm"
                  className="gap-2"
                >
                  {onBreak ? (
                    <><Play className="h-4 w-4" /> Resume Work</>
                  ) : (
                    <><Coffee className="h-4 w-4" /> Take Break</>
                  )}
                </Button>
              </div>
            )}
          </header>
          <div className="flex-1 p-6 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}

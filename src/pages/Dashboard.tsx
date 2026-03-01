import { useState, useEffect } from 'react';
import { StatsCard } from '@/components/StatsCard';
import { useAuth } from '@/contexts/AuthContext';
import { getStaffDashboard } from '@/services/api';
import { Users, Phone, ThumbsUp, CalendarClock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalAssigned: 0,
    callsToday: 0,
    connected: 0,
    notConnected: 0,
    followUpPending: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      if (user?.role !== 'staff') {
        setLoading(false);
        return;
      }
      
      try {
        const data = await getStaffDashboard();
        setStats(data);
      } catch (error) {
        console.error('Failed to load dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [user]);

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (user?.role !== 'staff') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back, {user?.name?.split(' ')[0]}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {user?.role === 'admin' ? 'Admin Dashboard' : 'Manager Dashboard'}
          </p>
        </div>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Dashboard coming soon for {user?.role} role</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, {user?.name?.split(' ')[0]}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Here's your CRM overview for today
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <StatsCard 
          title="Total Assigned" 
          value={stats.totalAssigned} 
          icon={<Users className="h-5 w-5" />} 
          variant="primary" 
        />
        <StatsCard 
          title="Calls Today" 
          value={stats.callsToday} 
          icon={<Phone className="h-5 w-5" />} 
          variant="accent" 
        />
        <StatsCard 
          title="Connected" 
          value={stats.connected} 
          icon={<ThumbsUp className="h-5 w-5" />} 
          variant="success" 
        />
        <StatsCard 
          title="Not Connected" 
          value={stats.notConnected} 
          icon={<Phone className="h-5 w-5" />} 
          variant="warning" 
        />
        <StatsCard 
          title="Follow-ups Pending" 
          value={stats.followUpPending} 
          icon={<CalendarClock className="h-5 w-5" />} 
          variant="info" 
        />
      </div>
    </div>
  );
}

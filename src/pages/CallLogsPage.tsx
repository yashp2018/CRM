import { mockCallLogs } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function CallLogsPage() {
  const [search, setSearch] = useState('');

  const filtered = mockCallLogs.filter(log =>
    (log.customer_name || '').toLowerCase().includes(search.toLowerCase()) ||
    log.call_status.toLowerCase().includes(search.toLowerCase())
  );

  const statusStyle = (status: string) => {
    switch (status) {
      case 'Interested': return 'bg-success/10 text-success border-success/20';
      case 'Not Interested': return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'No Answer': return 'bg-warning/10 text-warning border-warning/20';
      case 'Call Back': return 'bg-info/10 text-info border-info/20';
      default: return '';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Call Logs</h1>
        <p className="text-sm text-muted-foreground">History of all customer calls</p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search logs..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-4 font-medium text-muted-foreground">Customer</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Notes</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Follow-up</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Call Time</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map(log => (
                <tr key={log.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-medium text-card-foreground">{log.customer_name}</td>
                  <td className="p-4"><Badge variant="outline" className={statusStyle(log.call_status)}>{log.call_status}</Badge></td>
                  <td className="p-4 text-muted-foreground max-w-xs truncate">{log.notes}</td>
                  <td className="p-4 text-muted-foreground">{log.follow_up_date || '—'}</td>
                  <td className="p-4 text-muted-foreground text-xs">{log.call_time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

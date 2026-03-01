import { useState } from 'react';
import { mockCustomers } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CustomersPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');

  const customers = user?.role === 'staff'
    ? mockCustomers.filter(c => c.assigned_to === user.id)
    : mockCustomers;

  const filtered = customers.filter(c =>
    c.full_name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    (c.loan_type_name || '').toLowerCase().includes(search.toLowerCase())
  );

  const maskMobile = (num: string) => {
    if (user?.role === 'staff') return num.substring(0, 5) + '*****';
    return num;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Customers</h1>
        <p className="text-sm text-muted-foreground">
          {user?.role === 'staff' ? 'Your assigned customers' : 'All customer records'}
        </p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search customers..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-4 font-medium text-muted-foreground">Name</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Mobile</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Email</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Loan Type</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Assigned To</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map(c => (
                <tr key={c.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-medium text-card-foreground">{c.full_name}</td>
                  <td className="p-4 font-mono text-muted-foreground">{maskMobile(c.mobile_number)}</td>
                  <td className="p-4 text-muted-foreground">{c.email}</td>
                  <td className="p-4"><Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">{c.loan_type_name}</Badge></td>
                  <td className="p-4 text-muted-foreground">{c.assigned_to_name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

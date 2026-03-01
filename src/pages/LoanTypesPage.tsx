import { useState } from 'react';
import { mockLoanTypes } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Plus, CreditCard, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { LoanType } from '@/types';
import { motion } from 'framer-motion';

export default function LoanTypesPage() {
  const [loanTypes, setLoanTypes] = useState<LoanType[]>(mockLoanTypes);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState<LoanType | null>(null);
  const [form, setForm] = useState({ loan_name: '', description: '' });

  const handleSave = () => {
    if (!form.loan_name) { toast.error('Loan name is required'); return; }
    if (editItem) {
      setLoanTypes(prev => prev.map(lt => lt.id === editItem.id ? { ...lt, ...form } : lt));
      toast.success('Loan type updated');
    } else {
      setLoanTypes(prev => [...prev, { id: Date.now(), ...form, created_at: new Date().toISOString() }]);
      toast.success('Loan type created');
    }
    setDialogOpen(false);
    setEditItem(null);
    setForm({ loan_name: '', description: '' });
  };

  const handleDelete = (id: number) => {
    setLoanTypes(prev => prev.filter(lt => lt.id !== id));
    toast.success('Loan type deleted');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Loan Types</h1>
          <p className="text-sm text-muted-foreground">Configure available loan categories</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) { setEditItem(null); setForm({ loan_name: '', description: '' }); } }}>
          <DialogTrigger asChild>
            <Button className="stat-gradient border-0 text-primary-foreground gap-2">
              <Plus className="h-4 w-4" /> Add Loan Type
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editItem ? 'Edit Loan Type' : 'New Loan Type'}</DialogTitle></DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input value={form.loan_name} onChange={e => setForm(f => ({ ...f, loan_name: e.target.value }))} placeholder="e.g. Personal Loan" />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Describe this loan type" rows={3} />
              </div>
              <Button onClick={handleSave} className="w-full stat-gradient border-0 text-primary-foreground">{editItem ? 'Update' : 'Create'}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loanTypes.map((lt, i) => (
          <motion.div
            key={lt.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border bg-card p-5 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <CreditCard className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-card-foreground text-sm">{lt.loan_name}</p>
                  <p className="text-[10px] text-muted-foreground">{lt.created_at}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => { setEditItem(lt); setForm({ loan_name: lt.loan_name, description: lt.description }); setDialogOpen(true); }}>
                  <Pencil className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => handleDelete(lt.id)}>
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">{lt.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

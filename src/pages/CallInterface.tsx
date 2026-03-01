import { useState, useEffect } from 'react';
import { getNextLead, startCall, completeCall } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Phone, PhoneCall, Loader2, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function CallInterface() {
  const { user } = useAuth();
  const [lead, setLead] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [calling, setCalling] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    call_status: '',
    notes: '',
    result: ''
  });

  const loadNextLead = async () => {
    setLoading(true);
    try {
      const data = await getNextLead();
      setLead(data);
    } catch (error) {
      toast.error('No leads available');
      setLead(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNextLead();
  }, []);

  const handleCall = async () => {
    setCalling(true);
    try {
      const data = await startCall(lead.id);
      window.location.href = data.telLink;
      toast.success('Opening dialer...');
      setTimeout(() => setDialogOpen(true), 1000);
    } catch (error) {
      toast.error('Failed to start call');
    } finally {
      setCalling(false);
    }
  };

  const handleSubmit = async () => {
    if (!formData.call_status || !formData.result || !formData.notes) {
      toast.error('All fields are required');
      return;
    }

    try {
      await completeCall({
        leadId: lead.id,
        call_status: formData.call_status,
        notes: formData.notes,
        result: formData.result
      });
      toast.success('Call completed successfully');
      setDialogOpen(false);
      setFormData({ call_status: '', notes: '', result: '' });
      loadNextLead();
    } catch (error) {
      toast.error('Failed to complete call');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No leads available at the moment</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Calling Interface</h1>
        <p className="text-sm text-muted-foreground">Next lead to call</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border bg-card p-6 shadow-sm max-w-md"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full stat-gradient flex items-center justify-center text-primary-foreground font-bold">
              {lead.full_name.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-card-foreground">{lead.full_name}</p>
              <p className="text-sm font-mono text-muted-foreground">{lead.mobile_number_masked}</p>
            </div>
          </div>
          <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
            {lead.loan_type_name}
          </Badge>
        </div>
        
        <div className="space-y-2 mb-4 text-sm">
          <p><span className="text-muted-foreground">City:</span> {lead.city_code}</p>
          <p><span className="text-muted-foreground">Stage:</span> {lead.stage}</p>
          <p><span className="text-muted-foreground">Attempts:</span> {lead.attempt_count}</p>
        </div>

        <Button
          onClick={handleCall}
          disabled={calling}
          className="w-full accent-gradient border-0 text-accent-foreground gap-2"
        >
          {calling ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> Starting Call...</>
          ) : (
            <><PhoneCall className="h-4 w-4" /> Start Call</>
          )}
        </Button>
      </motion.div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-accent" /> Complete Call
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="space-y-2">
              <Label>Call Status</Label>
              <Select value={formData.call_status} onValueChange={v => setFormData(f => ({ ...f, call_status: v }))}>
                <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="answered">Answered</SelectItem>
                  <SelectItem value="not_answered">Not Answered</SelectItem>
                  <SelectItem value="busy">Busy</SelectItem>
                  <SelectItem value="switched_off">Switched Off</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Result</Label>
              <Select value={formData.result} onValueChange={v => setFormData(f => ({ ...f, result: v }))}>
                <SelectTrigger><SelectValue placeholder="Select result" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="CONNECTED">Connected</SelectItem>
                  <SelectItem value="NOT_CONNECTED">Not Connected</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea 
                value={formData.notes} 
                onChange={e => setFormData(f => ({ ...f, notes: e.target.value }))} 
                placeholder="Enter call notes..." 
                rows={3} 
              />
            </div>
            <Button onClick={handleSubmit} className="w-full stat-gradient border-0 text-primary-foreground gap-2">
              <MessageSquare className="h-4 w-4" /> Complete Call
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

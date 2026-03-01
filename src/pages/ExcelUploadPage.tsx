import { useState } from 'react';
import { mockLoanTypes } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Upload, FileSpreadsheet, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function ExcelUploadPage() {
  const [selectedLoanType, setSelectedLoanType] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleUpload = () => {
    if (!selectedLoanType) { toast.error('Please select a loan type first'); return; }
    if (!file) { toast.error('Please select an Excel file'); return; }
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setSuccess(true);
      toast.success(`Uploaded ${file.name} for ${mockLoanTypes.find(l => l.id.toString() === selectedLoanType)?.loan_name}`);
      setTimeout(() => { setSuccess(false); setFile(null); setSelectedLoanType(''); }, 3000);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Upload Excel</h1>
        <p className="text-sm text-muted-foreground">Import customer data from Excel spreadsheets</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-lg rounded-xl border bg-card p-6 shadow-sm"
      >
        <div className="space-y-5">
          <div className="space-y-2">
            <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Loan Type *
            </Label>
            <Select value={selectedLoanType} onValueChange={setSelectedLoanType}>
              <SelectTrigger><SelectValue placeholder="Select loan type before upload" /></SelectTrigger>
              <SelectContent>
                {mockLoanTypes.map(lt => (
                  <SelectItem key={lt.id} value={lt.id.toString()}>{lt.loan_name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Excel File (.xlsx)
            </Label>
            <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
              onClick={() => document.getElementById('file-input')?.click()}
            >
              {file ? (
                <div className="flex items-center justify-center gap-3">
                  <FileSpreadsheet className="h-8 w-8 text-accent" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-card-foreground">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>
              ) : (
                <>
                  <Upload className="h-10 w-10 mx-auto text-muted-foreground/50 mb-2" />
                  <p className="text-sm text-muted-foreground">Click to select or drag & drop</p>
                  <p className="text-xs text-muted-foreground/60 mt-1">Supports .xlsx files</p>
                </>
              )}
              <Input
                id="file-input"
                type="file"
                accept=".xlsx,.xls"
                className="hidden"
                onChange={e => setFile(e.target.files?.[0] || null)}
              />
            </div>
          </div>

          <Button
            onClick={handleUpload}
            disabled={uploading || success}
            className={`w-full gap-2 border-0 text-primary-foreground ${success ? 'bg-success' : 'stat-gradient'}`}
          >
            {success ? (
              <><CheckCircle className="h-4 w-4" /> Uploaded Successfully</>
            ) : uploading ? (
              'Processing...'
            ) : (
              <><Upload className="h-4 w-4" /> Upload & Import</>
            )}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

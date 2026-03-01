import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { motion } from 'framer-motion';

const monthlyData = [
  { month: 'Jan', calls: 145, interested: 42 },
  { month: 'Feb', calls: 198, interested: 65 },
  { month: 'Mar', calls: 167, interested: 53 },
  { month: 'Apr', calls: 220, interested: 78 },
  { month: 'May', calls: 245, interested: 92 },
  { month: 'Jun', calls: 189, interested: 61 },
];

const loanDist = [
  { name: 'Personal', value: 35, color: 'hsl(215, 70%, 28%)' },
  { name: 'Home', value: 25, color: 'hsl(170, 55%, 42%)' },
  { name: 'Business', value: 20, color: 'hsl(38, 92%, 50%)' },
  { name: 'Auto', value: 12, color: 'hsl(205, 80%, 52%)' },
  { name: 'Education', value: 8, color: 'hsl(262, 52%, 50%)' },
];

const conversionData = [
  { month: 'Jan', rate: 29 },
  { month: 'Feb', rate: 33 },
  { month: 'Mar', rate: 32 },
  { month: 'Apr', rate: 35 },
  { month: 'May', rate: 38 },
  { month: 'Jun', rate: 32 },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reports & Analytics</h1>
        <p className="text-sm text-muted-foreground">Performance insights and trends</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-card-foreground mb-4">Monthly Calls vs Interested</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'hsl(215, 12%, 50%)' }} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(215, 12%, 50%)' }} />
              <Tooltip />
              <Bar dataKey="calls" fill="hsl(215, 70%, 28%)" radius={[4, 4, 0, 0]} name="Total Calls" />
              <Bar dataKey="interested" fill="hsl(170, 55%, 42%)" radius={[4, 4, 0, 0]} name="Interested" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-card-foreground mb-4">Loan Type Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={loanDist} cx="50%" cy="50%" innerRadius={65} outerRadius={110} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {loanDist.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-xl border bg-card p-6 shadow-sm lg:col-span-2">
          <h3 className="text-sm font-semibold text-card-foreground mb-4">Conversion Rate Trend (%)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={conversionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'hsl(215, 12%, 50%)' }} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(215, 12%, 50%)' }} />
              <Tooltip />
              <Line type="monotone" dataKey="rate" stroke="hsl(170, 55%, 42%)" strokeWidth={2} dot={{ fill: 'hsl(170, 55%, 42%)', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
}

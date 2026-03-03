import { useState } from 'react';
import { 
  Download, 
  Users, 
  ShoppingBag, 
  DollarSign,
  FileText,
  BarChart3
} from 'lucide-react';
import { salesChartData, categoryDistribution } from '@/data/admin';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const COLORS = ['#D13B3B', '#F57224', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#6B7280'];

const reportTypes = [
  { id: 'sales', name: 'Sales Report', icon: DollarSign, description: 'Revenue, orders, and transaction data' },
  { id: 'customers', name: 'Customer Report', icon: Users, description: 'User demographics and behavior' },
  { id: 'products', name: 'Product Report', icon: ShoppingBag, description: 'Best sellers and inventory' },
  { id: 'vendors', name: 'Vendor Report', icon: BarChart3, description: 'Vendor performance and commissions' },
];

export function Reports() {
  const [dateRange, setDateRange] = useState('month');
  const [selectedReport, setSelectedReport] = useState('sales');

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-1">Exportable reports and business insights</p>
        </div>
        <div className="flex gap-3">
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-border rounded-xl bg-white dark:bg-card"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <button className="btn-primary">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* Report Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {reportTypes.map((report) => (
          <button
            key={report.id}
            onClick={() => setSelectedReport(report.id)}
            className={`p-4 rounded-2xl text-left transition-colors ${
              selectedReport === report.id 
                ? 'bg-[var(--coral)] text-white' 
                : 'bg-white dark:bg-card card-shadow hover:bg-muted'
            }`}
          >
            <report.icon className={`w-8 h-8 mb-3 ${selectedReport === report.id ? 'text-white' : 'text-[var(--coral)]'}`} />
            <h3 className="font-semibold">{report.name}</h3>
            <p className={`text-sm mt-1 ${selectedReport === report.id ? 'text-white/80' : 'text-muted-foreground'}`}>
              {report.description}
            </p>
          </button>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Sales Chart */}
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Sales Overview</h3>
            <button className="p-2 hover:bg-muted rounded-lg">
              <Download className="w-4 h-4" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #E5E7EB',
                  borderRadius: '12px'
                }} 
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="sales" 
                name="Sales (Rs.)" 
                stroke="#D13B3B" 
                strokeWidth={2}
                dot={{ fill: '#D13B3B', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Sales by Category</h3>
            <button className="p-2 hover:bg-muted rounded-lg">
              <Download className="w-4 h-4" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RePieChart>
              <Pie
                data={categoryDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name} ${percentage}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryDistribution.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </RePieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Total Revenue</p>
          <h3 className="text-2xl font-bold mt-1">Rs. 24.5L</h3>
          <p className="text-sm text-green-600 mt-1">+14.5% from last period</p>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Total Orders</p>
          <h3 className="text-2xl font-bold mt-1">1,247</h3>
          <p className="text-sm text-green-600 mt-1">+8.2% from last period</p>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Average Order Value</p>
          <h3 className="text-2xl font-bold mt-1">Rs. 1,968</h3>
          <p className="text-sm text-red-600 mt-1">-2.1% from last period</p>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Conversion Rate</p>
          <h3 className="text-2xl font-bold mt-1">3.24%</h3>
          <p className="text-sm text-green-600 mt-1">+0.5% from last period</p>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
        <h3 className="text-lg font-semibold mb-6">Recently Generated Reports</h3>
        <div className="space-y-3">
          {[
            { name: 'Monthly Sales Report - January 2024', date: 'Generated on Feb 1, 2024', type: 'Sales' },
            { name: 'Vendor Performance Q4 2023', date: 'Generated on Jan 15, 2024', type: 'Vendor' },
            { name: 'Customer Demographics Report', date: 'Generated on Jan 10, 2024', type: 'Customer' },
            { name: 'Inventory Status Report', date: 'Generated on Jan 5, 2024', type: 'Product' },
          ].map((report, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-border rounded-xl hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[var(--coral)]/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[var(--coral)]" />
                </div>
                <div>
                  <p className="font-medium">{report.name}</p>
                  <p className="text-sm text-muted-foreground">{report.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-muted rounded-full text-xs">{report.type}</span>
                <button className="p-2 hover:bg-muted rounded-lg">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

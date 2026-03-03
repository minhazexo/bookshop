import { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingCart, 
  Users, 
  BookOpen, 
  Store,
  Package,
  Star,
  AlertCircle
} from 'lucide-react';
import { adminStats, salesChartData, categoryDistribution } from '@/data/admin';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const COLORS = ['#D13B3B', '#F57224', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#6B7280'];

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ElementType;
  trend: 'up' | 'down';
}

function StatCard({ title, value, change, icon: Icon, trend }: StatCardProps) {
  return (
    <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-muted-foreground text-sm">{title}</p>
          <h3 className="text-2xl font-bold mt-1">{value}</h3>
          <div className={`flex items-center gap-1 mt-2 text-sm ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>{change}% from last month</span>
          </div>
        </div>
        <div className="w-12 h-12 bg-[var(--coral)]/10 rounded-xl flex items-center justify-center">
          <Icon className="w-6 h-6 text-[var(--coral)]" />
        </div>
      </div>
    </div>
  );
}

export function AdminDashboard() {
  const [timeRange, setTimeRange] = useState('month');

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening with your store.</p>
        </div>
        <select 
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-4 py-2 border border-border rounded-xl bg-white dark:bg-card"
        >
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="year">This Year</option>
        </select>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Total Revenue" 
          value={`Rs. ${(adminStats.totalSales / 100000).toFixed(1)}L`}
          change={14.5}
          icon={DollarSign}
          trend="up"
        />
        <StatCard 
          title="Total Orders" 
          value={adminStats.totalOrders.toLocaleString()}
          change={8.2}
          icon={ShoppingCart}
          trend="up"
        />
        <StatCard 
          title="Total Customers" 
          value={adminStats.totalCustomers.toLocaleString()}
          change={12.3}
          icon={Users}
          trend="up"
        />
        <StatCard 
          title="Total Vendors" 
          value={adminStats.totalVendors.toString()}
          change={5.1}
          icon={Store}
          trend="up"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Total Books</p>
            <h3 className="text-xl font-bold">{adminStats.totalBooks.toLocaleString()}</h3>
          </div>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center">
            <Package className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Pending Orders</p>
            <h3 className="text-xl font-bold">{adminStats.pendingOrders}</h3>
          </div>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow flex items-center gap-4">
          <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Low Stock Items</p>
            <h3 className="text-xl font-bold">{adminStats.lowStockItems}</h3>
          </div>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
            <Star className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Pending Reviews</p>
            <h3 className="text-xl font-bold">{adminStats.pendingReviews}</h3>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Sales Chart */}
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <h3 className="text-lg font-semibold mb-6">Sales Overview</h3>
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
              <Line 
                type="monotone" 
                dataKey="orders" 
                name="Orders" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={{ fill: '#3B82F6', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <h3 className="text-lg font-semibold mb-6">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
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
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
        <h3 className="text-lg font-semibold mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { action: 'New order received', detail: 'Order #ORD-1234 - Rs. 3,500', time: '5 minutes ago', type: 'order' },
            { action: 'New vendor application', detail: 'Islamabad Book House', time: '1 hour ago', type: 'vendor' },
            { action: 'Low stock alert', detail: 'The Midnight Library - 3 left', time: '2 hours ago', type: 'alert' },
            { action: 'New review submitted', detail: '5 stars on Atomic Habits', time: '3 hours ago', type: 'review' },
            { action: 'Product updated', detail: 'Project Hail Mary - Price changed', time: '5 hours ago', type: 'product' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-border last:border-0">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  activity.type === 'order' ? 'bg-green-100 text-green-600' :
                  activity.type === 'vendor' ? 'bg-blue-100 text-blue-600' :
                  activity.type === 'alert' ? 'bg-red-100 text-red-600' :
                  activity.type === 'review' ? 'bg-purple-100 text-purple-600' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {activity.type === 'order' && <ShoppingCart className="w-5 h-5" />}
                  {activity.type === 'vendor' && <Store className="w-5 h-5" />}
                  {activity.type === 'alert' && <AlertCircle className="w-5 h-5" />}
                  {activity.type === 'review' && <Star className="w-5 h-5" />}
                  {activity.type === 'product' && <BookOpen className="w-5 h-5" />}
                </div>
                <div>
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-muted-foreground">{activity.detail}</p>
                </div>
              </div>
              <span className="text-sm text-muted-foreground">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

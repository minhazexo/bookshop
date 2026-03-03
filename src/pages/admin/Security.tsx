import { useState } from 'react';
import { 
  Shield, 
  Lock, 
  UserCheck, 
  Ban,
  History,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Search,
  Download,
  Filter
} from 'lucide-react';
import { auditLogs } from '@/data/admin';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function Security() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLogs = auditLogs.filter(log => 
    log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.action.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Security Controls</h1>
          <p className="text-muted-foreground mt-1">Role-based access, audit logs, and fraud detection</p>
        </div>
      </div>

      <Tabs defaultValue="access" className="space-y-8">
        <TabsList className="w-full justify-start bg-white dark:bg-card p-2 rounded-2xl">
          <TabsTrigger value="access" className="rounded-xl">Access Control</TabsTrigger>
          <TabsTrigger value="logs" className="rounded-xl">Audit Logs</TabsTrigger>
          <TabsTrigger value="fraud" className="rounded-xl">Fraud Detection</TabsTrigger>
          <TabsTrigger value="blocked" className="rounded-xl">IP Blocking</TabsTrigger>
        </TabsList>

        {/* Access Control */}
        <TabsContent value="access">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Admin Users */}
            <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
              <h3 className="text-lg font-semibold flex items-center gap-2 mb-6">
                <UserCheck className="w-5 h-5" />
                Admin Users
              </h3>
              <div className="space-y-3">
                {[
                  { name: 'Admin User', email: 'admin@bookhaven.com', role: 'Super Admin', lastActive: '2 mins ago' },
                  { name: 'Manager One', email: 'manager@bookhaven.com', role: 'Manager', lastActive: '1 hour ago' },
                  { name: 'Support Lead', email: 'support@bookhaven.com', role: 'Support', lastActive: '3 hours ago' },
                ].map((user, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-border rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[var(--coral)] rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">{user.name[0]}</span>
                      </div>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                        {user.role}
                      </span>
                      <p className="text-xs text-muted-foreground mt-1">{user.lastActive}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-3 border border-dashed border-border rounded-xl text-muted-foreground hover:bg-muted transition-colors">
                + Add Admin User
              </button>
            </div>

            {/* Role Permissions */}
            <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
              <h3 className="text-lg font-semibold flex items-center gap-2 mb-6">
                <Lock className="w-5 h-5" />
                Role Permissions
              </h3>
              <div className="space-y-4">
                {[
                  { role: 'Super Admin', permissions: ['Full Access', 'User Management', 'Settings', 'Reports'] },
                  { role: 'Manager', permissions: ['Product Management', 'Order Management', 'Vendor Management'] },
                  { role: 'Support', permissions: ['View Orders', 'Support Tickets', 'Customer Management'] },
                ].map((item, index) => (
                  <div key={index} className="p-4 border border-border rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{item.role}</span>
                      <button className="text-sm text-[var(--coral)]">Edit</button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.permissions.map((perm, i) => (
                        <span key={i} className="px-2 py-1 bg-muted rounded text-xs">
                          {perm}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Audit Logs */}
        <TabsContent value="logs">
          <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <History className="w-5 h-5" />
                Activity Logs
              </h3>
              <div className="flex gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search logs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 py-2 border border-border rounded-lg text-sm"
                  />
                </div>
                <button className="px-4 py-2 border border-border rounded-lg text-sm flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <button className="px-4 py-2 border border-border rounded-lg text-sm flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {filteredLogs.map((log) => (
                <div key={log.id} className="flex items-start gap-4 p-4 border border-border rounded-xl">
                  <div className="w-10 h-10 bg-[var(--coral)]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <History className="w-5 h-5 text-[var(--coral)]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{log.userName}</span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-sm text-muted-foreground">{log.action}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{log.details}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>IP: {log.ipAddress}</span>
                      <span>{new Date(log.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Fraud Detection */}
        <TabsContent value="fraud">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Alerts */}
            <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
              <h3 className="text-lg font-semibold flex items-center gap-2 mb-6">
                <AlertTriangle className="w-5 h-5" />
                Fraud Alerts
              </h3>
              <div className="space-y-3">
                {[
                  { type: 'Suspicious Order', detail: 'Multiple orders from same IP', severity: 'high', time: '10 mins ago' },
                  { type: 'Failed Payments', detail: '5 failed attempts on card ending 4242', severity: 'medium', time: '1 hour ago' },
                  { type: 'Account Takeover', detail: 'Login from unusual location', severity: 'high', time: '2 hours ago' },
                ].map((alert, index) => (
                  <div key={index} className={`p-4 border rounded-xl ${
                    alert.severity === 'high' ? 'border-red-200 bg-red-50' : 'border-amber-200 bg-amber-50'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <p className={`font-medium ${alert.severity === 'high' ? 'text-red-700' : 'text-amber-700'}`}>
                          {alert.type}
                        </p>
                        <p className={`text-sm ${alert.severity === 'high' ? 'text-red-600' : 'text-amber-600'}`}>
                          {alert.detail}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 bg-white rounded-lg hover:bg-gray-100">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </button>
                        <button className="p-2 bg-white rounded-lg hover:bg-gray-100">
                          <XCircle className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Settings */}
            <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
              <h3 className="text-lg font-semibold flex items-center gap-2 mb-6">
                <Shield className="w-5 h-5" />
                Fraud Detection Settings
              </h3>
              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 border border-border rounded-xl cursor-pointer">
                  <div>
                    <p className="font-medium">Enable Fraud Detection</p>
                    <p className="text-sm text-muted-foreground">Automatically detect suspicious activity</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </label>
                <label className="flex items-center justify-between p-4 border border-border rounded-xl cursor-pointer">
                  <div>
                    <p className="font-medium">Block Multiple Failed Logins</p>
                    <p className="text-sm text-muted-foreground">Block IP after 5 failed attempts</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </label>
                <label className="flex items-center justify-between p-4 border border-border rounded-xl cursor-pointer">
                  <div>
                    <p className="font-medium">Require Email Verification</p>
                    <p className="text-sm text-muted-foreground">For new accounts and high-value orders</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </label>
                <label className="flex items-center justify-between p-4 border border-border rounded-xl cursor-pointer">
                  <div>
                    <p className="font-medium">Geolocation Check</p>
                    <p className="text-sm text-muted-foreground">Alert on logins from unusual locations</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </label>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* IP Blocking */}
        <TabsContent value="blocked">
          <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Ban className="w-5 h-5" />
                Blocked IP Addresses
              </h3>
              <button className="btn-primary">
                + Block IP
              </button>
            </div>
            <div className="space-y-3">
              {[
                { ip: '192.168.1.100', reason: 'Multiple failed logins', blockedAt: '2024-01-20', expiresAt: '2024-01-27' },
                { ip: '10.0.0.50', reason: 'Suspicious activity', blockedAt: '2024-01-19', expiresAt: '2024-02-19' },
                { ip: '172.16.0.25', reason: 'Fraudulent orders', blockedAt: '2024-01-18', expiresAt: 'Never' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-border rounded-xl">
                  <div>
                    <p className="font-medium font-mono">{item.ip}</p>
                    <p className="text-sm text-muted-foreground">{item.reason}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Blocked: {item.blockedAt} • Expires: {item.expiresAt}
                    </p>
                  </div>
                  <button className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors">
                    Unblock
                  </button>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

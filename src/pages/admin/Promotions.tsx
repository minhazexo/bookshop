import { useState } from 'react';
import { 
  Search, 
  Plus, 
  Tag, 
  Calendar, 
  Percent,
  Users,
  MoreHorizontal,
  Edit,
  Trash2,
  Copy
} from 'lucide-react';
import { promotions } from '@/data/admin';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const statusBadges = {
  active: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  scheduled: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  expired: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400',
};

export function PromotionsManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredPromotions = promotions.filter(promo => {
    const matchesSearch = promo.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         promo.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || promo.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Promotions & Marketing</h1>
          <p className="text-muted-foreground mt-1">Manage discount codes, flash sales, and campaigns</p>
        </div>
        <button onClick={() => setIsAddDialogOpen(true)} className="btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          Create Promotion
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Active Promotions</p>
          <h3 className="text-2xl font-bold mt-1 text-green-600">
            {promotions.filter(p => p.status === 'active').length}
          </h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Scheduled</p>
          <h3 className="text-2xl font-bold mt-1 text-blue-600">
            {promotions.filter(p => p.status === 'scheduled').length}
          </h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Total Usage</p>
          <h3 className="text-2xl font-bold mt-1">
            {promotions.reduce((acc, p) => acc + p.usageCount, 0)}
          </h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Total Discount Given</p>
          <h3 className="text-2xl font-bold mt-1">Rs. 125,000</h3>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search promotions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-border rounded-xl bg-white dark:bg-card"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-3 border border-border rounded-xl bg-white dark:bg-card"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="scheduled">Scheduled</option>
          <option value="expired">Expired</option>
        </select>
      </div>

      {/* Promotions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPromotions.map((promo) => (
          <div key={promo.id} className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[var(--coral)]/10 rounded-xl flex items-center justify-center">
                <Tag className="w-6 h-6 text-[var(--coral)]" />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger className="p-2 hover:bg-muted rounded-lg">
                  <MoreHorizontal className="w-5 h-5" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Copy className="w-4 h-4 mr-2" />
                    Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            
            <div className="mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusBadges[promo.status as keyof typeof statusBadges]}`}>
                {promo.status}
              </span>
            </div>
            
            <h3 className="text-xl font-bold mb-1">{promo.code}</h3>
            <p className="text-sm text-muted-foreground mb-4">{promo.description}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Percent className="w-4 h-4 text-muted-foreground" />
                <span>{promo.type === 'percentage' ? `${promo.value}% off` : `Rs. ${promo.value} off`}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span>{promo.startDate} to {promo.endDate}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span>{promo.usageCount} / {promo.usageLimit} used</span>
              </div>
            </div>
            
            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Min Order: Rs. {promo.minOrder}</span>
                <span className="text-muted-foreground">Max Discount: Rs. {promo.maxDiscount}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Promotion Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Promotion</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Promo Code *</label>
              <input 
                type="text" 
                placeholder="e.g., SUMMER20"
                className="w-full px-4 py-2 border border-border rounded-xl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <input 
                type="text" 
                placeholder="e.g., Summer sale discount"
                className="w-full px-4 py-2 border border-border rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Discount Type</label>
                <select className="w-full px-4 py-2 border border-border rounded-xl">
                  <option value="percentage">Percentage</option>
                  <option value="fixed">Fixed Amount</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Discount Value</label>
                <input 
                  type="number" 
                  placeholder="20"
                  className="w-full px-4 py-2 border border-border rounded-xl"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Min Order (Rs.)</label>
                <input 
                  type="number" 
                  placeholder="1000"
                  className="w-full px-4 py-2 border border-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Max Discount (Rs.)</label>
                <input 
                  type="number" 
                  placeholder="500"
                  className="w-full px-4 py-2 border border-border rounded-xl"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Start Date</label>
                <input 
                  type="date" 
                  className="w-full px-4 py-2 border border-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">End Date</label>
                <input 
                  type="date" 
                  className="w-full px-4 py-2 border border-border rounded-xl"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Usage Limit</label>
              <input 
                type="number" 
                placeholder="100"
                className="w-full px-4 py-2 border border-border rounded-xl"
              />
            </div>
            <div className="flex gap-3 pt-4">
              <button 
                onClick={() => setIsAddDialogOpen(false)}
                className="flex-1 btn-outline"
              >
                Cancel
              </button>
              <button 
                onClick={() => setIsAddDialogOpen(false)}
                className="flex-1 btn-primary"
              >
                Create Promotion
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

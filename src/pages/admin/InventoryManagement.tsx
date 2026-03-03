import { useState } from 'react';
import { 
  Search, 
  AlertTriangle, 
  Package, 
  Bell,
  Plus,
  Minus,
  RefreshCw
} from 'lucide-react';
import { books } from '@/data/books';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export function InventoryManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [stockFilter, setStockFilter] = useState('all');
  const [selectedBook, setSelectedBook] = useState<typeof books[0] | null>(null);
  const [isAdjustDialogOpen, setIsAdjustDialogOpen] = useState(false);
  const [adjustQuantity, setAdjustQuantity] = useState(0);

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStock = stockFilter === 'all' || 
                        (stockFilter === 'low' && book.stockQuantity < 10) ||
                        (stockFilter === 'out' && book.stockQuantity === 0) ||
                        (stockFilter === 'in' && book.stockQuantity >= 10);
    return matchesSearch && matchesStock;
  });

  const lowStockCount = books.filter(b => b.stockQuantity < 10 && b.stockQuantity > 0).length;
  const outOfStockCount = books.filter(b => b.stockQuantity === 0).length;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Inventory Control</h1>
          <p className="text-muted-foreground mt-1">Track stock levels and manage restocking</p>
        </div>
        <button className="btn-primary">
          <RefreshCw className="w-4 h-4 mr-2" />
          Sync Inventory
        </button>
      </div>

      {/* Alerts */}
      {(lowStockCount > 0 || outOfStockCount > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {lowStockCount > 0 && (
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/40 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p className="font-medium text-amber-800 dark:text-amber-400">Low Stock Alert</p>
                <p className="text-sm text-amber-700 dark:text-amber-500">{lowStockCount} items running low</p>
              </div>
            </div>
          )}
          {outOfStockCount > 0 && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/40 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="font-medium text-red-800 dark:text-red-400">Out of Stock</p>
                <p className="text-sm text-red-700 dark:text-red-500">{outOfStockCount} items unavailable</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Total SKUs</p>
          <h3 className="text-2xl font-bold mt-1">{books.length}</h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">In Stock</p>
          <h3 className="text-2xl font-bold mt-1 text-green-600">
            {books.filter(b => b.stockQuantity > 0).length}
          </h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Low Stock</p>
          <h3 className="text-2xl font-bold mt-1 text-amber-600">{lowStockCount}</h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Out of Stock</p>
          <h3 className="text-2xl font-bold mt-1 text-red-600">{outOfStockCount}</h3>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search books..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-border rounded-xl bg-white dark:bg-card"
          />
        </div>
        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          className="px-4 py-3 border border-border rounded-xl bg-white dark:bg-card"
        >
          <option value="all">All Stock</option>
          <option value="in">In Stock</option>
          <option value="low">Low Stock</option>
          <option value="out">Out of Stock</option>
        </select>
      </div>

      {/* Inventory Table */}
      <div className="bg-white dark:bg-card rounded-2xl card-shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left px-6 py-4 font-medium">Book</th>
              <th className="text-left px-6 py-4 font-medium">Current Stock</th>
              <th className="text-left px-6 py-4 font-medium">Status</th>
              <th className="text-left px-6 py-4 font-medium">Low Stock Alert</th>
              <th className="text-right px-6 py-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map((book) => (
              <tr key={book.id} className="border-t border-border hover:bg-muted/30">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img 
                      src={book.cover} 
                      alt={book.title}
                      className="w-10 h-14 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-medium">{book.title}</p>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className={`font-bold text-lg ${
                    book.stockQuantity === 0 ? 'text-red-600' :
                    book.stockQuantity < 10 ? 'text-amber-600' :
                    'text-green-600'
                  }`}>
                    {book.stockQuantity}
                  </p>
                </td>
                <td className="px-6 py-4">
                  {book.stockQuantity === 0 ? (
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                      Out of Stock
                    </span>
                  ) : book.stockQuantity < 10 ? (
                    <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
                      Low Stock
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      In Stock
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">At 5 units</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => { setSelectedBook(book); setIsAdjustDialogOpen(true); }}
                    className="px-4 py-2 bg-[var(--coral)] text-white rounded-lg text-sm font-medium hover:bg-[var(--coral)]/90 transition-colors"
                  >
                    Adjust Stock
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Adjust Stock Dialog */}
      <Dialog open={isAdjustDialogOpen} onOpenChange={setIsAdjustDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Adjust Stock</DialogTitle>
          </DialogHeader>
          {selectedBook && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-muted rounded-xl">
                <img 
                  src={selectedBook.cover} 
                  alt={selectedBook.title}
                  className="w-16 h-20 rounded-lg object-cover"
                />
                <div>
                  <p className="font-medium">{selectedBook.title}</p>
                  <p className="text-sm text-muted-foreground">Current: {selectedBook.stockQuantity} units</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Adjustment</label>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setAdjustQuantity(Math.max(-selectedBook.stockQuantity, adjustQuantity - 1))}
                    className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-muted/80"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input 
                    type="number" 
                    value={adjustQuantity}
                    onChange={(e) => setAdjustQuantity(Number(e.target.value))}
                    className="flex-1 px-4 py-2 border border-border rounded-xl text-center"
                  />
                  <button 
                    onClick={() => setAdjustQuantity(adjustQuantity + 1)}
                    className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-muted/80"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  New stock level: {selectedBook.stockQuantity + adjustQuantity} units
                </p>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button 
                  onClick={() => setIsAdjustDialogOpen(false)}
                  className="flex-1 btn-outline"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setIsAdjustDialogOpen(false)}
                  className="flex-1 btn-primary"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

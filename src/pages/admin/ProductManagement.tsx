import { useState } from 'react';
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Upload,
  Download,
  Package
} from 'lucide-react';
import { books } from '@/data/books';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export function ProductManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedBook, setSelectedBook] = useState<typeof books[0] | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.isbn.includes(searchQuery);
    const matchesCategory = categoryFilter === 'all' || book.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ['Fiction', 'Non-Fiction', 'Academic', 'Islamic', 'Children', 'History', 'Literature'];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Product Management</h1>
          <p className="text-muted-foreground mt-1">Manage books, inventory, and categories</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-outline">
            <Upload className="w-4 h-4 mr-2" />
            Bulk Upload
          </button>
          <button className="btn-outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
          <button onClick={() => setIsAddDialogOpen(true)} className="btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            Add Book
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Total Books</p>
          <h3 className="text-2xl font-bold mt-1">{books.length}</h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">In Stock</p>
          <h3 className="text-2xl font-bold mt-1 text-green-600">
            {books.filter(b => b.inStock).length}
          </h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">On Sale</p>
          <h3 className="text-2xl font-bold mt-1 text-[var(--coral)]">
            {books.filter(b => b.isOnSale).length}
          </h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Low Stock</p>
          <h3 className="text-2xl font-bold mt-1 text-amber-600">
            {books.filter(b => b.stockQuantity < 10).length}
          </h3>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by title, author, or ISBN..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-border rounded-xl bg-white dark:bg-card"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-3 border border-border rounded-xl bg-white dark:bg-card"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <button className="px-4 py-3 border border-border rounded-xl bg-white dark:bg-card flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white dark:bg-card rounded-2xl card-shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left px-6 py-4 font-medium">Book</th>
              <th className="text-left px-6 py-4 font-medium">Category</th>
              <th className="text-left px-6 py-4 font-medium">Price</th>
              <th className="text-left px-6 py-4 font-medium">Stock</th>
              <th className="text-left px-6 py-4 font-medium">Status</th>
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
                      className="w-12 h-16 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-medium">{book.title}</p>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                      <p className="text-xs text-muted-foreground">ISBN: {book.isbn}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-muted rounded-full text-xs">
                    {book.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium">Rs. {book.price.toLocaleString()}</p>
                    {book.isOnSale && (
                      <p className="text-xs text-green-600">-{book.discount}% off</p>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4" />
                    <span className={book.stockQuantity < 10 ? 'text-red-600' : ''}>
                      {book.stockQuantity}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-1">
                    {book.inStock && (
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs">In Stock</span>
                    )}
                    {book.isNew && (
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">New</span>
                    )}
                    {book.isBestseller && (
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-700 rounded text-xs">Bestseller</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger className="p-2 hover:bg-muted rounded-lg">
                      <MoreHorizontal className="w-5 h-5" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => { setSelectedBook(book); setIsEditDialogOpen(true); }}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Book Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Book</DialogTitle>
          </DialogHeader>
          {selectedBook && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Title</label>
                  <input 
                    type="text" 
                    defaultValue={selectedBook.title}
                    className="w-full px-4 py-2 border border-border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Author</label>
                  <input 
                    type="text" 
                    defaultValue={selectedBook.author}
                    className="w-full px-4 py-2 border border-border rounded-xl"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Price</label>
                  <input 
                    type="number" 
                    defaultValue={selectedBook.price}
                    className="w-full px-4 py-2 border border-border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Stock</label>
                  <input 
                    type="number" 
                    defaultValue={selectedBook.stockQuantity}
                    className="w-full px-4 py-2 border border-border rounded-xl"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select defaultValue={selectedBook.category} className="w-full px-4 py-2 border border-border rounded-xl">
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea 
                  defaultValue={selectedBook.description}
                  rows={4}
                  className="w-full px-4 py-2 border border-border rounded-xl"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  onClick={() => setIsEditDialogOpen(false)}
                  className="flex-1 btn-outline"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setIsEditDialogOpen(false)}
                  className="flex-1 btn-primary"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Book Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Book</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title *</label>
                <input 
                  type="text" 
                  placeholder="Book title"
                  className="w-full px-4 py-2 border border-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Author *</label>
                <input 
                  type="text" 
                  placeholder="Author name"
                  className="w-full px-4 py-2 border border-border rounded-xl"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">ISBN *</label>
                <input 
                  type="text" 
                  placeholder="978-..."
                  className="w-full px-4 py-2 border border-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Publisher</label>
                <input 
                  type="text" 
                  placeholder="Publisher name"
                  className="w-full px-4 py-2 border border-border rounded-xl"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Price *</label>
                <input 
                  type="number" 
                  placeholder="0"
                  className="w-full px-4 py-2 border border-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Stock *</label>
                <input 
                  type="number" 
                  placeholder="0"
                  className="w-full px-4 py-2 border border-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Pages</label>
                <input 
                  type="number" 
                  placeholder="0"
                  className="w-full px-4 py-2 border border-border rounded-xl"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Category *</label>
                <select className="w-full px-4 py-2 border border-border rounded-xl">
                  <option value="">Select category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Format</label>
                <select className="w-full px-4 py-2 border border-border rounded-xl">
                  <option value="Paperback">Paperback</option>
                  <option value="Hardcover">Hardcover</option>
                  <option value="E-book">E-book</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea 
                placeholder="Book description..."
                rows={4}
                className="w-full px-4 py-2 border border-border rounded-xl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Cover Image</label>
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Drag & drop or click to upload</p>
              </div>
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
                Add Book
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

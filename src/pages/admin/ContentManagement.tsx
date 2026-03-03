import { useState } from 'react';
import { 
  Image, 
  FileText, 
  Edit, 
  Eye, 
  Plus,
  Trash2,
  Upload
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function ContentManagement() {
  const [isBannerDialogOpen, setIsBannerDialogOpen] = useState(false);
  const [isPageDialogOpen, setIsPageDialogOpen] = useState(false);

  const banners = [
    { id: 1, title: 'Summer Sale', position: 'Homepage Hero', status: 'active', clicks: 1250 },
    { id: 2, title: 'New Arrivals', position: 'Homepage Section', status: 'active', clicks: 890 },
    { id: 3, title: 'Flash Sale', position: 'Homepage Hero', status: 'scheduled', clicks: 0 },
  ];

  const pages = [
    { id: 1, title: 'About Us', slug: 'about', lastUpdated: '2024-01-15', status: 'published' },
    { id: 2, title: 'Contact', slug: 'contact', lastUpdated: '2024-01-10', status: 'published' },
    { id: 3, title: 'Shipping Policy', slug: 'shipping', lastUpdated: '2024-01-05', status: 'published' },
    { id: 4, title: 'Returns Policy', slug: 'returns', lastUpdated: '2024-01-05', status: 'published' },
  ];

  const blogPosts = [
    { id: 1, title: '10 Must-Read Books of 2024', author: 'Admin', date: '2024-01-20', views: 1250 },
    { id: 2, title: 'Interview with Bestselling Author', author: 'Editor', date: '2024-01-18', views: 890 },
    { id: 3, title: 'How to Build a Reading Habit', author: 'Admin', date: '2024-01-15', views: 2100 },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Content Management</h1>
          <p className="text-muted-foreground mt-1">Manage banners, pages, and blog posts</p>
        </div>
      </div>

      <Tabs defaultValue="banners" className="space-y-8">
        <TabsList className="w-full justify-start bg-white dark:bg-card p-2 rounded-2xl">
          <TabsTrigger value="banners" className="rounded-xl">Banners</TabsTrigger>
          <TabsTrigger value="pages" className="rounded-xl">Pages</TabsTrigger>
          <TabsTrigger value="blog" className="rounded-xl">Blog Posts</TabsTrigger>
        </TabsList>

        {/* Banners */}
        <TabsContent value="banners">
          <div className="flex justify-end mb-6">
            <button 
              onClick={() => setIsBannerDialogOpen(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Banner
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {banners.map((banner) => (
              <div key={banner.id} className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
                <div className="aspect-video bg-muted rounded-xl mb-4 flex items-center justify-center">
                  <Image className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="font-semibold mb-1">{banner.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{banner.position}</p>
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    banner.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {banner.status}
                  </span>
                  <span className="text-sm text-muted-foreground">{banner.clicks} clicks</span>
                </div>
                <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                  <button className="flex-1 py-2 text-sm border border-border rounded-lg hover:bg-muted transition-colors">
                    <Edit className="w-4 h-4 inline mr-1" />
                    Edit
                  </button>
                  <button className="flex-1 py-2 text-sm border border-border rounded-lg hover:bg-muted transition-colors">
                    <Eye className="w-4 h-4 inline mr-1" />
                    Preview
                  </button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Pages */}
        <TabsContent value="pages">
          <div className="flex justify-end mb-6">
            <button 
              onClick={() => setIsPageDialogOpen(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Page
            </button>
          </div>
          <div className="bg-white dark:bg-card rounded-2xl card-shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-6 py-4 font-medium">Page Title</th>
                  <th className="text-left px-6 py-4 font-medium">Slug</th>
                  <th className="text-left px-6 py-4 font-medium">Last Updated</th>
                  <th className="text-left px-6 py-4 font-medium">Status</th>
                  <th className="text-right px-6 py-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pages.map((page) => (
                  <tr key={page.id} className="border-t border-border hover:bg-muted/30">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-muted-foreground" />
                        <span className="font-medium">{page.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-muted-foreground font-mono">/{page.slug}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-muted-foreground">{page.lastUpdated}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                        {page.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 hover:bg-muted rounded-lg">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-muted rounded-lg">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-red-100 rounded-lg text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* Blog Posts */}
        <TabsContent value="blog">
          <div className="flex justify-end mb-6">
            <button className="btn-primary">
              <Plus className="w-4 h-4 mr-2" />
              New Post
            </button>
          </div>
          <div className="space-y-4">
            {blogPosts.map((post) => (
              <div key={post.id} className="bg-white dark:bg-card rounded-2xl p-6 card-shadow flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-muted rounded-xl flex items-center justify-center">
                    <Image className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{post.title}</h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                      <span>By {post.author}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.views} views</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-muted rounded-lg">
                    <Edit className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-muted rounded-lg">
                    <Eye className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-red-100 rounded-lg text-red-600">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Add Banner Dialog */}
      <Dialog open={isBannerDialogOpen} onOpenChange={setIsBannerDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Add New Banner</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Banner Title</label>
              <input type="text" className="w-full px-4 py-2 border border-border rounded-xl" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Position</label>
              <select className="w-full px-4 py-2 border border-border rounded-xl">
                <option>Homepage Hero</option>
                <option>Homepage Section</option>
                <option>Category Page</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Banner Image</label>
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Drag & drop or click to upload</p>
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <button onClick={() => setIsBannerDialogOpen(false)} className="flex-1 btn-outline">Cancel</button>
              <button onClick={() => setIsBannerDialogOpen(false)} className="flex-1 btn-primary">Add Banner</button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Page Dialog */}
      <Dialog open={isPageDialogOpen} onOpenChange={setIsPageDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Page</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Page Title</label>
              <input type="text" className="w-full px-4 py-2 border border-border rounded-xl" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Slug</label>
              <input type="text" className="w-full px-4 py-2 border border-border rounded-xl" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Content</label>
              <textarea rows={6} className="w-full px-4 py-2 border border-border rounded-xl" />
            </div>
            <div className="flex gap-3 pt-4">
              <button onClick={() => setIsPageDialogOpen(false)} className="flex-1 btn-outline">Cancel</button>
              <button onClick={() => setIsPageDialogOpen(false)} className="flex-1 btn-primary">Create Page</button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

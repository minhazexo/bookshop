import { useNavigate } from 'react-router-dom';
import { User, Package, Heart, MapPin, LogOut, ChevronRight } from 'lucide-react';
import { useStore } from '@/sections/store';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useStore();
  
  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }
  
  const menuItems = [
    { id: 'orders', label: 'My Orders', icon: Package, description: 'View order history and track shipments' },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, description: 'Books you have saved for later' },
    { id: 'addresses', label: 'Addresses', icon: MapPin, description: 'Manage shipping addresses' },
    { id: 'profile', label: 'Profile Settings', icon: User, description: 'Edit your personal information' },
  ];
  
  return (
    <div className="min-h-screen bg-[var(--paper)] paper-texture pt-32 pb-16">
      <div className="container mx-auto px-[6vw]">
        {/* Profile Header */}
        <div className="bg-white dark:bg-card rounded-[28px] p-8 card-shadow mb-8">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-[var(--coral)] rounded-full flex items-center justify-center">
              <span className="text-3xl font-bold text-white">{user?.name?.[0] || 'U'}</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">{user?.name}</h1>
              <p className="text-muted-foreground">{user?.email}</p>
              <p className="text-sm text-muted-foreground mt-1">Member since {new Date(user?.createdAt || '').getFullYear()}</p>
            </div>
          </div>
        </div>
        
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="w-full justify-start bg-white dark:bg-card p-2 rounded-2xl">
            <TabsTrigger value="overview" className="rounded-xl">Overview</TabsTrigger>
            <TabsTrigger value="orders" className="rounded-xl">Orders</TabsTrigger>
            <TabsTrigger value="wishlist" className="rounded-xl">Wishlist</TabsTrigger>
            <TabsTrigger value="settings" className="rounded-xl">Settings</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  className="flex items-center gap-4 p-6 bg-white dark:bg-card rounded-2xl card-shadow hover:card-shadow-hover transition-shadow text-left"
                >
                  <div className="w-12 h-12 bg-[var(--coral)]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-[var(--coral)]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.label}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </button>
              ))}
            </div>
            
            <button
              onClick={() => { logout(); navigate('/'); }}
              className="flex items-center gap-4 p-6 bg-red-50 dark:bg-red-900/20 rounded-2xl text-red-600 mt-4 w-full"
            >
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/40 rounded-xl flex items-center justify-center">
                <LogOut className="w-6 h-6" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold">Logout</h3>
                <p className="text-sm opacity-80">Sign out of your account</p>
              </div>
              <ChevronRight className="w-5 h-5" />
            </button>
          </TabsContent>
          
          <TabsContent value="orders">
            <div className="bg-white dark:bg-card rounded-2xl p-8 card-shadow">
              <h2 className="text-xl font-bold mb-6">Order History</h2>
              {user?.orders && user.orders.length > 0 ? (
                <div className="space-y-4">
                  {user.orders.map((order) => (
                    <div key={order.id} className="p-4 border border-border rounded-xl">
                      <p>Order #{order.id}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No orders yet</p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="wishlist">
            <div className="bg-white dark:bg-card rounded-2xl p-8 card-shadow">
              <h2 className="text-xl font-bold mb-6">My Wishlist</h2>
              <p className="text-muted-foreground">Your wishlist items will appear here.</p>
            </div>
          </TabsContent>
          
          <TabsContent value="settings">
            <div className="bg-white dark:bg-card rounded-2xl p-8 card-shadow">
              <h2 className="text-xl font-bold mb-6">Profile Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input type="text" defaultValue={user?.name} className="w-full px-4 py-3 border border-border rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input type="email" defaultValue={user?.email} className="w-full px-4 py-3 border border-border rounded-xl" />
                </div>
                <button className="btn-primary">Save Changes</button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

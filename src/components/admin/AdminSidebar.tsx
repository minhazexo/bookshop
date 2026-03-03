import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Store, 
  BookOpen, 
  ShoppingBag, 
  Package, 
  Tag, 
  FileText, 
  MessageSquare, 
  BarChart3, 
  Settings, 
  Shield, 
  Headphones,
  ChevronLeft,
  LogOut
} from 'lucide-react';

interface AdminSidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
}

const menuItems = [
  { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/admin/users', icon: Users, label: 'Users' },
  { path: '/admin/vendors', icon: Store, label: 'Vendors' },
  { path: '/admin/products', icon: BookOpen, label: 'Products' },
  { path: '/admin/orders', icon: ShoppingBag, label: 'Orders' },
  { path: '/admin/inventory', icon: Package, label: 'Inventory' },
  { path: '/admin/promotions', icon: Tag, label: 'Promotions' },
  { path: '/admin/content', icon: FileText, label: 'Content' },
  { path: '/admin/reviews', icon: MessageSquare, label: 'Reviews' },
  { path: '/admin/reports', icon: BarChart3, label: 'Reports' },
  { path: '/admin/settings', icon: Settings, label: 'Settings' },
  { path: '/admin/security', icon: Shield, label: 'Security' },
  { path: '/admin/support', icon: Headphones, label: 'Support' },
];

export function AdminSidebar({ isCollapsed, setIsCollapsed }: AdminSidebarProps) {
  return (
    <aside 
      className={`fixed left-0 top-0 h-full bg-[#1A1A1A] text-white transition-all duration-300 z-50 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-white/10">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--coral)] rounded-lg flex items-center justify-center">
              <span className="font-bold text-sm">BH</span>
            </div>
            <span className="font-semibold">Admin</span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`p-2 hover:bg-white/10 rounded-lg transition-colors ${isCollapsed ? 'mx-auto' : ''}`}
        >
          <ChevronLeft className={`w-5 h-5 transition-transform ${isCollapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-8rem)]">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-xl transition-colors ${
                isActive 
                  ? 'bg-[var(--coral)] text-white' 
                  : 'text-gray-400 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-white/10">
        <NavLink
          to="/"
          className="flex items-center gap-3 px-3 py-3 rounded-xl text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && <span className="text-sm font-medium">Exit Admin</span>}
        </NavLink>
      </div>
    </aside>
  );
}

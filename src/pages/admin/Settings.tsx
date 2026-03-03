import { useState } from 'react';
import { 
  Store, 
  CreditCard, 
  Truck, 
  Bell, 
  Mail,
  Save,
  Globe,
  Percent,
  Package
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { systemSettings } from '@/data/admin';

export function Settings() {
  const [settings] = useState(systemSettings);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">System Settings</h1>
          <p className="text-muted-foreground mt-1">Configure store settings and preferences</p>
        </div>
        <button className="btn-primary">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </button>
      </div>

      <Tabs defaultValue="general" className="space-y-8">
        <TabsList className="w-full justify-start bg-white dark:bg-card p-2 rounded-2xl">
          <TabsTrigger value="general" className="rounded-xl">General</TabsTrigger>
          <TabsTrigger value="payment" className="rounded-xl">Payment</TabsTrigger>
          <TabsTrigger value="shipping" className="rounded-xl">Shipping</TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-xl">Notifications</TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general">
          <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Store className="w-5 h-5" />
              Store Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Store Name</label>
                <input 
                  type="text" 
                  defaultValue={settings.storeName}
                  className="w-full px-4 py-3 border border-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Store Email</label>
                <input 
                  type="email" 
                  defaultValue={settings.storeEmail}
                  className="w-full px-4 py-3 border border-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Store Phone</label>
                <input 
                  type="tel" 
                  defaultValue={settings.storePhone}
                  className="w-full px-4 py-3 border border-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Currency</label>
                <select defaultValue={settings.currency} className="w-full px-4 py-3 border border-border rounded-xl">
                  <option value="PKR">Pakistani Rupee (PKR)</option>
                  <option value="USD">US Dollar (USD)</option>
                  <option value="EUR">Euro (EUR)</option>
                  <option value="GBP">British Pound (GBP)</option>
                </select>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                <Percent className="w-5 h-5" />
                Tax Settings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Tax Rate (%)</label>
                  <input 
                    type="number" 
                    defaultValue={settings.taxRate}
                    className="w-full px-4 py-3 border border-border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Tax Display</label>
                  <select className="w-full px-4 py-3 border border-border rounded-xl">
                    <option value="included">Included in price</option>
                    <option value="excluded">Excluded from price</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Payment Settings */}
        <TabsContent value="payment">
          <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Payment Methods
            </h3>
            
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 border border-border rounded-xl cursor-pointer hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-green-600 font-bold text-sm">COD</span>
                  </div>
                  <div>
                    <p className="font-medium">Cash on Delivery</p>
                    <p className="text-sm text-muted-foreground">Pay when you receive</p>
                  </div>
                </div>
                <input type="checkbox" defaultChecked={settings.paymentMethods.cod} className="w-5 h-5" />
              </label>

              <label className="flex items-center justify-between p-4 border border-border rounded-xl cursor-pointer hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">Credit/Debit Card</p>
                    <p className="text-sm text-muted-foreground">Visa, Mastercard, etc.</p>
                  </div>
                </div>
                <input type="checkbox" defaultChecked={settings.paymentMethods.creditCard} className="w-5 h-5" />
              </label>

              <label className="flex items-center justify-between p-4 border border-border rounded-xl cursor-pointer hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                    <span className="text-amber-600 font-bold text-sm">JC</span>
                  </div>
                  <div>
                    <p className="font-medium">JazzCash</p>
                    <p className="text-sm text-muted-foreground">Mobile wallet payment</p>
                  </div>
                </div>
                <input type="checkbox" defaultChecked={settings.paymentMethods.jazzCash} className="w-5 h-5" />
              </label>

              <label className="flex items-center justify-between p-4 border border-border rounded-xl cursor-pointer hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-green-600 font-bold text-sm">EP</span>
                  </div>
                  <div>
                    <p className="font-medium">EasyPaisa</p>
                    <p className="text-sm text-muted-foreground">Mobile wallet payment</p>
                  </div>
                </div>
                <input type="checkbox" defaultChecked={settings.paymentMethods.easyPaisa} className="w-5 h-5" />
              </label>

              <label className="flex items-center justify-between p-4 border border-border rounded-xl cursor-pointer hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <span className="text-purple-600 font-bold text-sm">BT</span>
                  </div>
                  <div>
                    <p className="font-medium">Bank Transfer</p>
                    <p className="text-sm text-muted-foreground">Direct bank transfer</p>
                  </div>
                </div>
                <input type="checkbox" defaultChecked={settings.paymentMethods.bankTransfer} className="w-5 h-5" />
              </label>
            </div>
          </div>
        </TabsContent>

        {/* Shipping Settings */}
        <TabsContent value="shipping">
          <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Truck className="w-5 h-5" />
              Shipping Configuration
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Free Shipping Threshold (Rs.)</label>
                <input 
                  type="number" 
                  defaultValue={settings.shipping.freeShippingThreshold}
                  className="w-full px-4 py-3 border border-border rounded-xl"
                />
                <p className="text-sm text-muted-foreground mt-1">Orders above this amount get free shipping</p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Default Shipping Cost (Rs.)</label>
                <input 
                  type="number" 
                  defaultValue={settings.shipping.defaultShippingCost}
                  className="w-full px-4 py-3 border border-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Express Shipping Cost (Rs.)</label>
                <input 
                  type="number" 
                  defaultValue={settings.shipping.expressShippingCost}
                  className="w-full px-4 py-3 border border-border rounded-xl"
                />
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="text-lg font-semibold mb-4">Shipping Zones</h3>
              <div className="space-y-3">
                {['Karachi', 'Lahore', 'Islamabad', 'Other Cities'].map((zone) => (
                  <div key={zone} className="flex items-center justify-between p-4 border border-border rounded-xl">
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-muted-foreground" />
                      <span>{zone}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">Active</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications">
          <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Email Notifications
            </h3>
            
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 border border-border rounded-xl cursor-pointer hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Order Confirmation</p>
                    <p className="text-sm text-muted-foreground">Send email when order is placed</p>
                  </div>
                </div>
                <input type="checkbox" defaultChecked={settings.notifications.orderConfirmation} className="w-5 h-5" />
              </label>

              <label className="flex items-center justify-between p-4 border border-border rounded-xl cursor-pointer hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Order Shipped</p>
                    <p className="text-sm text-muted-foreground">Send email when order is shipped</p>
                  </div>
                </div>
                <input type="checkbox" defaultChecked={settings.notifications.orderShipped} className="w-5 h-5" />
              </label>

              <label className="flex items-center justify-between p-4 border border-border rounded-xl cursor-pointer hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Order Delivered</p>
                    <p className="text-sm text-muted-foreground">Send email when order is delivered</p>
                  </div>
                </div>
                <input type="checkbox" defaultChecked={settings.notifications.orderDelivered} className="w-5 h-5" />
              </label>

              <label className="flex items-center justify-between p-4 border border-border rounded-xl cursor-pointer hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Low Stock Alert</p>
                    <p className="text-sm text-muted-foreground">Notify when products are running low</p>
                  </div>
                </div>
                <input type="checkbox" defaultChecked={settings.notifications.lowStockAlert} className="w-5 h-5" />
              </label>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Gift } from 'lucide-react';
import { useStore } from '@/sections/store';
import { Link } from 'react-router-dom';
import { Separator } from '@/components/ui/separator';

export function CartPage() {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useStore();
  const cartTotal = getCartTotal();
  
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--paper)] paper-texture pt-32 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">Looks like you haven't added any books yet.</p>
          <Link to="/" className="btn-primary">Start Shopping</Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-[var(--paper)] paper-texture pt-32 pb-16">
      <div className="container mx-auto px-[6vw]">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart ({cart.length} items)</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => {
              const hasDiscount = item.book.isOnSale && item.book.discount;
              const price = hasDiscount 
                ? item.book.price * (1 - item.book.discount! / 100) 
                : item.book.price;
              
              return (
                <div key={item.book.id} className="flex gap-4 p-4 bg-white dark:bg-card rounded-2xl card-shadow">
                  <Link to={`/book/${item.book.id}`}>
                    <img
                      src={item.book.cover}
                      alt={item.book.title}
                      className="w-24 h-36 object-cover rounded-xl"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/book/${item.book.id}`}>
                      <h3 className="font-semibold text-lg hover:text-[var(--coral)] transition-colors">{item.book.title}</h3>
                    </Link>
                    <p className="text-sm text-muted-foreground">{item.book.author}</p>
                    
                    <div className="flex items-center gap-2 mt-2">
                      <span className="font-semibold text-[var(--coral)]">Rs. {price.toLocaleString()}</span>
                      {hasDiscount && (
                        <span className="text-sm text-muted-foreground line-through">Rs. {item.book.price.toLocaleString()}</span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.book.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.book.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <button
                        onClick={() => removeFromCart(item.book.id)}
                        className="p-2 text-muted-foreground hover:text-[var(--coral)] transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Summary */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>Rs. {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <div className="flex justify-between text-lg font-bold mb-6">
                <span>Total</span>
                <span className="text-[var(--coral)]">Rs. {cartTotal.toLocaleString()}</span>
              </div>
              
              <button onClick={() => navigate('/checkout')} className="w-full btn-primary mb-4">
                Proceed to Checkout
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
              
              <Link to="/" className="w-full btn-outline block text-center">
                Continue Shopping
              </Link>
              
              {/* Promo Code */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Gift className="w-4 h-4" />
                  <span className="text-sm">Have a promo code?</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

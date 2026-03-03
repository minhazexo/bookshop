import { useNavigate } from 'react-router-dom';
import { Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '@/sections/store';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

export function CartDrawer() {
  const navigate = useNavigate();
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeFromCart, 
    getCartTotal,
    getCartCount
  } = useStore();
  
  const cartTotal = getCartTotal();
  const cartCount = getCartCount();
  
  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };
  
  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col">
        <SheetHeader className="space-y-2.5 pb-4">
          <SheetTitle className="flex items-center gap-2 text-xl">
            <ShoppingBag className="w-5 h-5" />
            Shopping Cart ({cartCount})
          </SheetTitle>
        </SheetHeader>
        
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
              <ShoppingBag className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Your cart is empty</h3>
            <p className="text-muted-foreground mb-6">
              Looks like you haven't added any books yet.
            </p>
            <button 
              onClick={() => {
                setIsCartOpen(false);
                navigate('/');
              }}
              className="btn-primary"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-4">
                {cart.map((item) => {
                  const hasDiscount = item.book.isOnSale && item.book.discount;
                  const price = hasDiscount 
                    ? item.book.price * (1 - item.book.discount! / 100) 
                    : item.book.price;
                  
                  return (
                    <div 
                      key={item.book.id}
                      className="flex gap-4 p-3 bg-muted/50 rounded-2xl"
                    >
                      <img
                        src={item.book.cover}
                        alt={item.book.title}
                        className="w-20 h-28 object-cover rounded-xl flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium line-clamp-1">{item.book.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.book.author}</p>
                        
                        <div className="flex items-center gap-2 mt-1">
                          <span className="font-semibold text-[var(--coral)]">
                            Rs. {price.toLocaleString()}
                          </span>
                          {hasDiscount && (
                            <span className="text-xs text-muted-foreground line-through">
                              Rs. {item.book.price.toLocaleString()}
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.book.id, item.quantity - 1)}
                              className="w-7 h-7 flex items-center justify-center bg-white dark:bg-card rounded-lg border border-border hover:bg-muted transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.book.id, item.quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center bg-white dark:bg-card rounded-lg border border-border hover:bg-muted transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          
                          <button
                            onClick={() => removeFromCart(item.book.id)}
                            className="p-2 text-muted-foreground hover:text-[var(--coral)] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
            
            <div className="pt-4 space-y-4">
              <Separator />
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>Rs. {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-[var(--coral)]">Rs. {cartTotal.toLocaleString()}</span>
                </div>
              </div>
              
              <button 
                onClick={handleCheckout}
                className="w-full btn-primary"
              >
                Proceed to Checkout
              </button>
              
              <button 
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/cart');
                }}
                className="w-full btn-outline"
              >
                View Cart
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

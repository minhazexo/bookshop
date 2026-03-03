import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight, CreditCard, Truck, MapPin, Lock } from 'lucide-react';
import { useStore } from '@/sections/store';
import { Separator } from '@/components/ui/separator';

const steps = [
  { id: 'shipping', label: 'Shipping', icon: MapPin },
  { id: 'payment', label: 'Payment', icon: CreditCard },
  { id: 'review', label: 'Review', icon: Lock },
];

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useStore();
  const [currentStep, setCurrentStep] = useState('shipping');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  
  const cartTotal = getCartTotal();
  const shipping = 0;
  const tax = Math.round(cartTotal * 0.1);
  const total = cartTotal + shipping + tax;
  
  if (cart.length === 0 && !isComplete) {
    navigate('/cart');
    return null;
  }
  
  const handleNext = () => {
    const currentIndex = steps.findIndex(s => s.id === currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].id);
    } else {
      handlePlaceOrder();
    }
  };
  
  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
      clearCart();
    }, 2000);
  };
  
  if (isComplete) {
    return (
      <div className="min-h-screen bg-[var(--paper)] paper-texture pt-32 pb-16 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-6">
            Thank you for your order. We'll send you a confirmation email shortly.
          </p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-[var(--paper)] paper-texture pt-32 pb-16">
      <div className="container mx-auto px-[6vw]">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        
        {/* Steps */}
        <div className="flex items-center justify-center mb-12">
          {steps.map((step, index) => {
            const isActive = step.id === currentStep;
            const isCompleted = steps.findIndex(s => s.id === currentStep) > index;
            
            return (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
                  isActive ? 'bg-[var(--coral)] text-white' : 
                  isCompleted ? 'bg-green-500 text-white' : 'bg-muted text-muted-foreground'
                }`}>
                  <step.icon className="w-4 h-4" />
                  <span className="font-medium">{step.label}</span>
                </div>
                {index < steps.length - 1 && (
                  <ChevronRight className="w-5 h-5 mx-2 text-muted-foreground" />
                )}
              </div>
            );
          })}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentStep === 'shipping' && (
              <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
                <h2 className="text-xl font-bold mb-6">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Full Name" className="px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--coral)]/30" />
                  <input type="tel" placeholder="Phone Number" className="px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--coral)]/30" />
                  <input type="text" placeholder="Street Address" className="md:col-span-2 px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--coral)]/30" />
                  <input type="text" placeholder="City" className="px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--coral)]/30" />
                  <input type="text" placeholder="Postal Code" className="px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--coral)]/30" />
                  <input type="text" placeholder="Country" className="md:col-span-2 px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--coral)]/30" />
                </div>
              </div>
            )}
            
            {currentStep === 'payment' && (
              <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
                <h2 className="text-xl font-bold mb-6">Payment Method</h2>
                <div className="space-y-4">
                  <label className="flex items-center gap-4 p-4 border border-border rounded-xl cursor-pointer hover:bg-muted transition-colors">
                    <input type="radio" name="payment" defaultChecked className="w-4 h-4 text-[var(--coral)]" />
                    <CreditCard className="w-6 h-6" />
                    <div>
                      <p className="font-medium">Credit/Debit Card</p>
                      <p className="text-sm text-muted-foreground">Visa, Mastercard, Amex</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-4 p-4 border border-border rounded-xl cursor-pointer hover:bg-muted transition-colors">
                    <input type="radio" name="payment" className="w-4 h-4 text-[var(--coral)]" />
                    <Truck className="w-6 h-6" />
                    <div>
                      <p className="font-medium">Cash on Delivery</p>
                      <p className="text-sm text-muted-foreground">Pay when you receive</p>
                    </div>
                  </label>
                </div>
                
                <div className="mt-6 space-y-4">
                  <input type="text" placeholder="Card Number" className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--coral)]/30" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="MM/YY" className="px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--coral)]/30" />
                    <input type="text" placeholder="CVC" className="px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--coral)]/30" />
                  </div>
                </div>
              </div>
            )}
            
            {currentStep === 'review' && (
              <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
                <h2 className="text-xl font-bold mb-6">Review Order</h2>
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.book.id} className="flex gap-4">
                      <img src={item.book.cover} alt={item.book.title} className="w-16 h-24 object-cover rounded-lg" />
                      <div className="flex-1">
                        <h4 className="font-medium">{item.book.title}</h4>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        <p className="text-[var(--coral)] font-medium">Rs. {(item.book.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <button 
              onClick={handleNext}
              disabled={isProcessing}
              className="w-full btn-primary mt-6"
            >
              {isProcessing ? 'Processing...' : currentStep === 'review' ? 'Place Order' : 'Continue'}
            </button>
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
                  <span>Rs. {tax.toLocaleString()}</span>
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-[var(--coral)]">Rs. {total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

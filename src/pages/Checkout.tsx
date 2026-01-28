import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Layout } from '@/components/layout/Layout';
import { RootState } from '@/store';
import { clearCart } from '@/store/cartSlice';
import { useAuth } from '@/hooks/useAuth';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Wallet, ChevronLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export default function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { toast } = useToast();
  const { user } = useAuth();
  const { items } = useSelector((state: RootState) => state.cart);

  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);

  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
  });

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 2999 ? 0 : 199;
  const total = subtotal + shipping;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);

    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    dispatch(clearCart());
    toast({
      title: 'Order placed successfully!',
      description: 'You will receive a confirmation email shortly.',
    });
    navigate('/');

    setLoading(false);
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <Layout>
      <div className="container-custom py-8 md:py-12">
        <button
          onClick={() => step === 1 ? navigate('/cart') : setStep(1)}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ChevronLeft className="h-4 w-4" />
          {step === 1 ? 'Back to Cart' : 'Back to Shipping'}
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {/* Progress */}
            <div className="flex items-center gap-4 mb-8">
              <div className={`flex items-center gap-2 ${step >= 1 ? 'text-foreground' : 'text-muted-foreground'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted'
                }`}>
                  {step > 1 ? <Check className="h-4 w-4" /> : '1'}
                </div>
                <span className="text-sm font-medium">Shipping</span>
              </div>
              <div className="flex-1 h-px bg-border" />
              <div className={`flex items-center gap-2 ${step >= 2 ? 'text-foreground' : 'text-muted-foreground'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted'
                }`}>
                  2
                </div>
                <span className="text-sm font-medium">Payment</span>
              </div>
            </div>

            {step === 1 && (
              <motion.form
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onSubmit={handleShippingSubmit}
                className="space-y-4"
              >
                <h2 className="font-display text-2xl mb-6">Shipping Information</h2>

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder="Full Name"
                    value={shippingInfo.fullName}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                    className="h-12"
                    required
                  />
                  <Input
                    placeholder="Phone Number"
                    value={shippingInfo.phone}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                    className="h-12"
                    required
                  />
                </div>

                <Input
                  placeholder="Address Line 1"
                  value={shippingInfo.addressLine1}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, addressLine1: e.target.value })}
                  className="h-12"
                  required
                />

                <Input
                  placeholder="Address Line 2 (optional)"
                  value={shippingInfo.addressLine2}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, addressLine2: e.target.value })}
                  className="h-12"
                />

                <div className="grid grid-cols-3 gap-4">
                  <Input
                    placeholder="City"
                    value={shippingInfo.city}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                    className="h-12"
                    required
                  />
                  <Input
                    placeholder="State"
                    value={shippingInfo.state}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                    className="h-12"
                    required
                  />
                  <Input
                    placeholder="PIN Code"
                    value={shippingInfo.postalCode}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, postalCode: e.target.value })}
                    className="h-12"
                    required
                  />
                </div>

                <Button type="submit" className="w-full h-12 mt-6">
                  Continue to Payment
                </Button>
              </motion.form>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="font-display text-2xl mb-6">Payment Method</h2>

                <div className="space-y-3">
                  {[
                    { id: 'card', icon: CreditCard, label: 'Credit / Debit Card' },
                    { id: 'upi', icon: Smartphone, label: 'UPI' },
                    { id: 'wallet', icon: Wallet, label: 'Digital Wallet' },
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`w-full flex items-center gap-4 p-4 border rounded-lg transition-colors ${
                        paymentMethod === method.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <method.icon className="h-5 w-5" />
                      <span className="font-medium">{method.label}</span>
                      <div className={`ml-auto w-5 h-5 rounded-full border-2 ${
                        paymentMethod === method.id
                          ? 'border-primary bg-primary'
                          : 'border-border'
                      }`}>
                        {paymentMethod === method.id && (
                          <Check className="h-full w-full text-primary-foreground p-0.5" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-4 pt-4 border-t border-border">
                    <Input placeholder="Card Number" className="h-12" />
                    <div className="grid grid-cols-2 gap-4">
                      <Input placeholder="MM/YY" className="h-12" />
                      <Input placeholder="CVV" className="h-12" />
                    </div>
                    <Input placeholder="Name on Card" className="h-12" />
                  </div>
                )}

                <Button
                  onClick={handlePlaceOrder}
                  className="w-full h-12 mt-6"
                  disabled={loading}
                >
                  {loading ? 'Processing...' : `Place Order - ₹${total.toLocaleString()}`}
                </Button>
              </motion.div>
            )}
          </div>

          {/* Order summary */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-card rounded-lg p-6">
              <h3 className="font-display text-lg mb-4">Order Summary</h3>

              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-20 bg-muted rounded overflow-hidden flex-shrink-0">
                      {item.image && (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      <p className="text-sm">₹{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between font-medium pt-2 border-t border-border">
                  <span>Total</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

import React, { useState, useEffect } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { X, Check, CreditCard, Truck, Package, ArrowLeft, Lock, MapPin } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CheckoutStep = 'shipping' | 'payment' | 'confirmation';

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { cartItems, cartTotal, discount, clearCart } = useCart();
  const { user, isAuthenticated, addresses, createOrder } = useAuth();
  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  
  const [shippingData, setShippingData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    phone: ''
  });

  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    nameOnCard: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Pre-fill user data if authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      setShippingData(prev => ({
        ...prev,
        email: user.email,
        firstName: user.first_name || '',
        lastName: user.last_name || '',
        phone: user.phone || ''
      }));
      
      // Select default address if available
      const defaultAddress = addresses.find(a => a.is_default);
      if (defaultAddress) {
        setSelectedAddressId(defaultAddress.id);
      }
    }
  }, [isAuthenticated, user, addresses]);

  // Fill shipping data from selected address
  useEffect(() => {
    if (selectedAddressId) {
      const address = addresses.find(a => a.id === selectedAddressId);
      if (address) {
        setShippingData(prev => ({
          ...prev,
          firstName: address.first_name,
          lastName: address.last_name,
          address: address.address_line1 + (address.address_line2 ? `, ${address.address_line2}` : ''),
          city: address.city,
          state: address.state,
          zip: address.zip_code,
          phone: address.phone || prev.phone
        }));
      }
    }
  }, [selectedAddressId, addresses]);

  const discountAmount = cartTotal * discount;
  const shippingFree = cartTotal >= 100;
  const shippingCost = shippingFree ? 0 : 9.99;
  const finalTotal = cartTotal - discountAmount + shippingCost;

  const validateShipping = () => {
    const newErrors: Record<string, string> = {};
    if (!shippingData.email) newErrors.email = 'Email is required';
    if (!shippingData.firstName) newErrors.firstName = 'First name is required';
    if (!shippingData.lastName) newErrors.lastName = 'Last name is required';
    if (!shippingData.address) newErrors.address = 'Address is required';
    if (!shippingData.city) newErrors.city = 'City is required';
    if (!shippingData.state) newErrors.state = 'State is required';
    if (!shippingData.zip) newErrors.zip = 'ZIP code is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = () => {
    const newErrors: Record<string, string> = {};
    if (!paymentData.cardNumber || paymentData.cardNumber.replace(/\s/g, '').length < 16) newErrors.cardNumber = 'Valid card number is required';
    if (!paymentData.expiry) newErrors.expiry = 'Expiry date is required';
    if (!paymentData.cvv || paymentData.cvv.length < 3) newErrors.cvv = 'Valid CVV is required';
    if (!paymentData.nameOnCard) newErrors.nameOnCard = 'Name on card is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateShipping()) {
      setStep('payment');
    }
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validatePayment()) {
      setIsProcessing(true);
      
      // Create order in database
      const orderItems = cartItems.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor
      }));

      const shippingAddress = {
        id: selectedAddressId || '',
        user_id: user?.id || '',
        label: 'Shipping',
        first_name: shippingData.firstName,
        last_name: shippingData.lastName,
        address_line1: shippingData.address,
        city: shippingData.city,
        state: shippingData.state,
        zip_code: shippingData.zip,
        country: 'USA',
        phone: shippingData.phone,
        is_default: false,
        created_at: new Date().toISOString()
      };

      const result = await createOrder({
        status: 'processing',
        subtotal: cartTotal,
        discount: discountAmount,
        shipping: shippingCost,
        total: finalTotal,
        shipping_address: shippingAddress,
        items: orderItems
      });

      setIsProcessing(false);
      
      if (result.success) {
        setOrderNumber(result.orderId || '');
        setStep('confirmation');
        clearCart();
      }
    }
  };

  const handleClose = () => {
    setStep('shipping');
    setShippingData({ email: user?.email || '', firstName: user?.first_name || '', lastName: user?.last_name || '', address: '', city: '', state: '', zip: '', phone: user?.phone || '' });
    setPaymentData({ cardNumber: '', expiry: '', cvv: '', nameOnCard: '' });
    setErrors({});
    setSelectedAddressId(null);
    onClose();
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  if (!isOpen) return null;

  const steps = [
    { id: 'shipping', label: 'Shipping', icon: Truck },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'confirmation', label: 'Confirm', icon: Package }
  ];

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={handleClose}>
      <div 
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            {step !== 'shipping' && step !== 'confirmation' && (
              <button
                onClick={() => setStep('shipping')}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <h2 className="text-xl font-semibold text-gray-900">Checkout</h2>
          </div>
          <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            {steps.map((s, idx) => (
              <React.Fragment key={s.id}>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step === s.id ? 'bg-indigo-600 text-white' :
                    steps.findIndex(st => st.id === step) > idx ? 'bg-green-500 text-white' :
                    'bg-gray-200 text-gray-500'
                  }`}>
                    {steps.findIndex(st => st.id === step) > idx ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <s.icon className="w-4 h-4" />
                    )}
                  </div>
                  <span className={`text-sm font-medium hidden sm:block ${
                    step === s.id ? 'text-indigo-600' : 'text-gray-500'
                  }`}>{s.label}</span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    steps.findIndex(st => st.id === step) > idx ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Shipping Step */}
          {step === 'shipping' && (
            <form onSubmit={handleShippingSubmit} className="space-y-4">
              {/* Saved Addresses */}
              {isAuthenticated && addresses.length > 0 && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Saved Addresses</label>
                  <div className="space-y-2">
                    {addresses.map((address) => (
                      <button
                        key={address.id}
                        type="button"
                        onClick={() => setSelectedAddressId(address.id)}
                        className={`w-full text-left p-3 border rounded-lg transition-all ${
                          selectedAddressId === address.id
                            ? 'border-indigo-500 bg-indigo-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <MapPin className={`w-5 h-5 mt-0.5 ${selectedAddressId === address.id ? 'text-indigo-600' : 'text-gray-400'}`} />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-gray-900">{address.label}</span>
                              {address.is_default && (
                                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">Default</span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">
                              {address.first_name} {address.last_name}, {address.address_line1}, {address.city}, {address.state} {address.zip_code}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAddressId(null);
                        setShippingData(prev => ({
                          ...prev,
                          address: '',
                          city: '',
                          state: '',
                          zip: ''
                        }));
                      }}
                      className={`w-full text-left p-3 border rounded-lg transition-all ${
                        selectedAddressId === null
                          ? 'border-indigo-500 bg-indigo-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <span className="text-sm font-medium text-indigo-600">+ Use a different address</span>
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={shippingData.email}
                  onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })}
                  className={`w-full px-4 py-2.5 border rounded-lg outline-none transition-all ${
                    errors.email ? 'border-red-500' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
                  }`}
                  placeholder="your@email.com"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input
                    type="text"
                    value={shippingData.firstName}
                    onChange={(e) => setShippingData({ ...shippingData, firstName: e.target.value })}
                    className={`w-full px-4 py-2.5 border rounded-lg outline-none transition-all ${
                      errors.firstName ? 'border-red-500' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
                    }`}
                  />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    value={shippingData.lastName}
                    onChange={(e) => setShippingData({ ...shippingData, lastName: e.target.value })}
                    className={`w-full px-4 py-2.5 border rounded-lg outline-none transition-all ${
                      errors.lastName ? 'border-red-500' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
                    }`}
                  />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input
                  type="text"
                  value={shippingData.address}
                  onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                  className={`w-full px-4 py-2.5 border rounded-lg outline-none transition-all ${
                    errors.address ? 'border-red-500' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
                  }`}
                  placeholder="123 Main St"
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input
                    type="text"
                    value={shippingData.city}
                    onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                    className={`w-full px-4 py-2.5 border rounded-lg outline-none transition-all ${
                      errors.city ? 'border-red-500' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
                    }`}
                  />
                  {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                  <input
                    type="text"
                    value={shippingData.state}
                    onChange={(e) => setShippingData({ ...shippingData, state: e.target.value })}
                    className={`w-full px-4 py-2.5 border rounded-lg outline-none transition-all ${
                      errors.state ? 'border-red-500' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
                    }`}
                  />
                  {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                  <input
                    type="text"
                    value={shippingData.zip}
                    onChange={(e) => setShippingData({ ...shippingData, zip: e.target.value })}
                    className={`w-full px-4 py-2.5 border rounded-lg outline-none transition-all ${
                      errors.zip ? 'border-red-500' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
                    }`}
                  />
                  {errors.zip && <p className="text-red-500 text-xs mt-1">{errors.zip}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone (optional)</label>
                <input
                  type="tel"
                  value={shippingData.phone}
                  onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  placeholder="(555) 123-4567"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 mt-6"
              >
                Continue to Payment
              </button>
            </form>
          )}

          {/* Payment Step */}
          {step === 'payment' && (
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              {/* Order Summary */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal ({cartItems.length} items)</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span>{shippingFree ? 'FREE' : '$9.99'}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg pt-2 border-t border-gray-200">
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                <div className="relative">
                  <input
                    type="text"
                    value={paymentData.cardNumber}
                    onChange={(e) => setPaymentData({ ...paymentData, cardNumber: formatCardNumber(e.target.value) })}
                    maxLength={19}
                    className={`w-full px-4 py-2.5 border rounded-lg outline-none transition-all ${
                      errors.cardNumber ? 'border-red-500' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
                    }`}
                    placeholder="1234 5678 9012 3456"
                  />
                  <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
                {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                  <input
                    type="text"
                    value={paymentData.expiry}
                    onChange={(e) => setPaymentData({ ...paymentData, expiry: e.target.value })}
                    className={`w-full px-4 py-2.5 border rounded-lg outline-none transition-all ${
                      errors.expiry ? 'border-red-500' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
                    }`}
                    placeholder="MM/YY"
                    maxLength={5}
                  />
                  {errors.expiry && <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                  <input
                    type="text"
                    value={paymentData.cvv}
                    onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value.replace(/\D/g, '') })}
                    className={`w-full px-4 py-2.5 border rounded-lg outline-none transition-all ${
                      errors.cvv ? 'border-red-500' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
                    }`}
                    placeholder="123"
                    maxLength={4}
                  />
                  {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name on Card</label>
                <input
                  type="text"
                  value={paymentData.nameOnCard}
                  onChange={(e) => setPaymentData({ ...paymentData, nameOnCard: e.target.value })}
                  className={`w-full px-4 py-2.5 border rounded-lg outline-none transition-all ${
                    errors.nameOnCard ? 'border-red-500' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
                  }`}
                  placeholder="John Doe"
                />
                {errors.nameOnCard && <p className="text-red-500 text-xs mt-1">{errors.nameOnCard}</p>}
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 mt-6 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Pay ${finalTotal.toFixed(2)}
                  </>
                )}
              </button>

              <p className="text-xs text-center text-gray-500 flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" />
                Your payment information is secure and encrypted
              </p>
            </form>
          )}

          {/* Confirmation Step */}
          {step === 'confirmation' && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h3>
              <p className="text-gray-600 mb-6">
                Thank you for your purchase. Your order #{orderNumber} has been placed successfully.
              </p>
              <p className="text-sm text-gray-500 mb-8">
                A confirmation email has been sent to {shippingData.email}
              </p>
              <button
                onClick={handleClose}
                className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;

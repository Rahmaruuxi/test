import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '@/redux/cartSlice';
import WaafiPayPaymentForm from '@/components/WaafiPayPaymentForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, ShoppingBag, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.user);
  
  // Get order details from navigation state
  const orderDetails = location.state?.orderDetails;
  const orderId = location.state?.orderId;
  const amount = location.state?.amount;

  const [paymentCompleted, setPaymentCompleted] = useState(false);

  useEffect(() => {
    // Redirect if not authenticated
    if (!isAuthenticated) {
      navigate('/login', { 
        state: { from: '/payment' } 
      });
      return;
    }

    // Redirect if no order details
    if (!orderId || !amount) {
      navigate('/cart');
      return;
    }
  }, [isAuthenticated, orderId, amount, navigate]);

  const handlePaymentSuccess = (payment) => {
    setPaymentCompleted(true);
    // Clear cart after successful payment
    dispatch(clearCart());
    console.log('Cart cleared after payment success');
    // You can add additional logic here like redirecting to order confirmation
  };

  const handlePaymentError = (error) => {
    console.error('Payment error:', error);
    // Handle payment error
  };

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  if (!orderId || !amount) {
    return null; // Will redirect to cart
  }

  if (paymentCompleted) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Payment Request Sent!</h1>
              <p className="text-gray-600 mb-8">
                Your payment request has been sent successfully. Please check your phone for the confirmation SMS.
              </p>
            </div>
            <div className="space-y-4">
              <Link to="/my-orders">
                <Button className="w-full md:w-auto">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  View My Orders
                </Button>
              </Link>
              <Link to="/">
                <Button variant="outline" className="w-full md:w-auto">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link to="/cart">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Cart
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Payment</h1>
            <p className="text-gray-600">Choose your payment method to complete your order</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {orderDetails && (
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Order ID:</span>
                        <span className="font-medium">{orderId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Amount:</span>
                        <span className="font-bold text-lg text-green-600">${amount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payment Method:</span>
                        <span className="font-medium">Mobile Money (WaafiPay)</span>
                      </div>
                    </div>
                  )}
                  
                                     <div className="border-t pt-4">
                     <div className="bg-green-50 p-3 rounded-lg">
                       <h4 className="font-medium text-green-900 mb-2">Order Details:</h4>
                       <div className="text-sm text-green-800 space-y-1">
                         <p>• Order will be processed after payment confirmation</p>
                         <p>• You'll receive order confirmation via email</p>
                         <p>• Track your order in "My Orders" section</p>
                       </div>
                     </div>
                   </div>
                </CardContent>
              </Card>
            </div>

            {/* Payment Form */}
            <div className="lg:col-span-1">
              <WaafiPayPaymentForm
                orderId={orderId}
                amount={amount}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage; 
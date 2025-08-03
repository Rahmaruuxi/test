import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useGetUserOrdersQuery } from '@/redux/api/orderApi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Package, Calendar, DollarSign, ShoppingBag, Sparkles, CreditCard, CheckCircle, Clock } from 'lucide-react';

const MyOrdersPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.user);
  const { data: orders, isLoading, error } = useGetUserOrdersQuery(undefined, {
    skip: !isAuthenticated, // Skip the query if user is not authenticated
  });

  // Debug logging
  console.log("🔍 MyOrdersPage - User:", user);
  console.log("🔍 MyOrdersPage - Orders:", orders);
  console.log("🔍 MyOrdersPage - Error:", error);
  console.log("🔍 MyOrdersPage - isAuthenticated:", isAuthenticated);

  // Use useEffect for navigation to prevent render-time navigation
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // Don't render anything if not authenticated (will redirect via useEffect)
  if (!isAuthenticated) {
    return null;
  }

  const getStatusColor = (status, paymentStatus) => {
    // If payment is pending, show payment status
    if (paymentStatus === 'pending') {
      return 'bg-orange-100 text-orange-800';
    }
    if (paymentStatus === 'paid') {
      return 'bg-green-100 text-green-800';
    }
    if (paymentStatus === 'failed') {
      return 'bg-red-100 text-red-800';
    }
    
    // Otherwise show order status
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status, paymentStatus) => {
    if (paymentStatus === 'pending') {
      return 'Payment Pending';
    }
    if (paymentStatus === 'paid') {
      return 'Paid';
    }
    if (paymentStatus === 'failed') {
      return 'Payment Failed';
    }
    
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const getStatusIcon = (status, paymentStatus) => {
    if (paymentStatus === 'pending') {
      return <Clock className="w-4 h-4" />;
    }
    if (paymentStatus === 'paid') {
      return <CheckCircle className="w-4 h-4" />;
    }
    if (paymentStatus === 'failed') {
      return <CreditCard className="w-4 h-4" />;
    }
    
    return <Package className="w-4 h-4" />;
  };

  const calculateOrderTotal = (products) => {
    return products.reduce((total, item) => {
      const price = item.product?.price || 0;
      const quantity = item.quantity || 0;
      return total + (price * quantity);
    }, 0);
  };

  const handlePayNow = (order) => {
    // Navigate to payment page with order details
    navigate('/payment', { 
      state: { 
        orderId: order._id,
        amount: calculateOrderTotal(order.products),
        products: order.products
      }
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-lg shadow-sm border p-6">
                    <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-red-800 mb-2">Error Loading Orders</h2>
              <p className="text-red-600">Failed to load your orders. Please try again later.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show modern "No Orders" page when user has no orders
  if (!orders || orders.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            {/* Back to Shop Button */}
            <div className="mb-12">
              <Button
                variant="outline"
                onClick={() => navigate('/')}
                className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm hover:bg-white border-2 border-blue-200 hover:border-blue-300 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <ArrowLeft className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 font-medium">Back to Shop</span>
              </Button>
            </div>

            {/* Main Content */}
            <div className="relative">
              {/* Decorative Elements */}
              <div className="absolute -top-8 -left-8 w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-20 animate-pulse delay-1000"></div>
              <div className="absolute top-1/2 -left-4 w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full opacity-30 animate-bounce"></div>
              <div className="absolute top-1/3 -right-4 w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-30 animate-bounce delay-500"></div>

              {/* Shopping Bag Icon */}
              <div className="relative mb-8">
                <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl">
                  <ShoppingBag className="w-16 h-16 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Text Content */}
              <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-800 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-6">
                No Orders Yet
              </h1>
              
              <p className="text-xl text-gray-600 mb-12 leading-relaxed">
                Ready to start your shopping journey? <br />
                Discover amazing products and create your first order!
              </p>

              {/* Modern Start Shopping Button */}
              <div className="relative group">
                <Button 
                  onClick={() => navigate('/')} 
                  className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 text-white px-12 py-6 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 border-0"
                >
                  <span className="relative z-10 flex items-center space-x-3">
                    <ShoppingBag className="w-6 h-6" />
                    <span>Start Shopping</span>
                    <Sparkles className="w-5 h-5" />
                  </span>
                  
                  {/* Animated background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show orders when user has orders
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-6">
              <Button
                variant="outline"
                onClick={() => navigate('/')}
                className="flex items-center space-x-2 bg-white hover:bg-gray-50 border-2 border-blue-200 hover:border-blue-300 transition-all duration-200"
              >
                <ArrowLeft className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 font-medium">Back to Shop</span>
              </Button>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                    My Orders
                  </h1>
                  <p className="text-gray-600 text-lg">Track your order history and status</p>
                </div>
              </div>
            </div>
          </div>

          {/* Orders List */}
          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order._id} className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                        <Package className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl font-bold text-gray-800">
                          Order #{order._id.slice(-8)}
                        </CardTitle>
                        <div className="flex items-center space-x-6 text-sm text-gray-600 mt-2">
                          <div className="flex items-center space-x-2 bg-white px-3 py-1 rounded-full shadow-sm">
                            <Calendar className="w-4 h-4 text-blue-500" />
                            <span className="font-medium">{new Date(order.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-2 bg-white px-3 py-1 rounded-full shadow-sm">
                            <DollarSign className="w-4 h-4 text-green-500" />
                            <span className="font-bold text-green-600">${calculateOrderTotal(order.products).toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Badge className={`${getStatusColor(order.status, order.paymentStatus)} px-4 py-2 text-sm font-semibold rounded-full shadow-sm flex items-center space-x-2`}>
                        {getStatusIcon(order.status, order.paymentStatus)}
                        <span>{getStatusText(order.status, order.paymentStatus)}</span>
                      </Badge>
                      
                      {/* Pay Now Button for pending payments */}
                      {order.paymentStatus === 'pending' && (
                        <Button
                          onClick={() => handlePayNow(order)}
                          className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
                        >
                          <CreditCard className="w-4 h-4" />
                          <span>Pay Now</span>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {order.products.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-blue-50 rounded-xl border border-blue-100 hover:shadow-md transition-all duration-200">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-xl flex items-center justify-center shadow-sm">
                            <span className="text-2xl">📦</span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800 text-lg">
                              {item.product?.name || 'Product not found'}
                            </h4>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className="text-sm text-gray-600 bg-white px-2 py-1 rounded-full border">
                                Qty: {item.quantity}
                              </span>
                              <span className="text-sm text-blue-600 font-medium">
                                ${(item.product?.price || 0).toFixed(2)} each
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-green-600">
                            ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrdersPage; 
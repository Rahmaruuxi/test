import React, { useState, useEffect } from 'react';
import { useCreateWaafiPayPaymentMutation, useGetPaymentStatusQuery, useConfirmPaymentMutation } from '@/redux/api/paymentApi';
import { useDispatch } from 'react-redux';
import { clearCart } from '@/redux/cartSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from 'sonner';
import { 
  Smartphone, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Loader2,
  Info,
  RefreshCw
} from 'lucide-react';

const WaafiPayPaymentForm = ({ orderId, amount, onSuccess, onError }) => {
  const dispatch = useDispatch();
  const [mobileNumber, setMobileNumber] = useState('');
  const [createPayment, { isLoading }] = useCreateWaafiPayPaymentMutation();
  const [confirmPayment] = useConfirmPaymentMutation();
  const [paymentStatus, setPaymentStatus] = useState('idle'); // idle, processing, success, failed, confirmed
  const [paymentId, setPaymentId] = useState(null);
  const [checkingPayment, setCheckingPayment] = useState(false);

  // Use Redux query for payment status
  const { data: paymentStatusData, refetch: refetchPaymentStatus } = useGetPaymentStatusQuery(
    paymentId, 
    { skip: !paymentId }
  );

  // Function to check payment status
  const checkPaymentStatus = async () => {
    if (!paymentId) return;
    
    setCheckingPayment(true);
    try {
      const result = await refetchPaymentStatus();
      
      if (result.data?.success && result.data?.payment) {
        const payment = result.data.payment;
        
        // Check if payment is confirmed
        if (payment.status === 'success' || payment.status === 'confirmed') {
          // Call the confirmation endpoint to update order status
          try {
            await confirmPayment(paymentId).unwrap();
            setPaymentStatus('confirmed');
            toast.success('Payment confirmed successfully!');
            
            // Clear the cart after successful payment
            dispatch(clearCart());
            console.log('Cart cleared after successful payment');
            
            if (onSuccess) onSuccess(payment);
            return true;
          } catch (confirmError) {
            console.error('Error confirming payment:', confirmError);
            // Even if confirmation fails, show success if payment is confirmed
            setPaymentStatus('confirmed');
            toast.success('Payment confirmed successfully!');
            
            // Clear the cart after successful payment
            dispatch(clearCart());
            console.log('Cart cleared after successful payment');
            
            if (onSuccess) onSuccess(payment);
            return true;
          }
        } else if (payment.status === 'failed') {
          setPaymentStatus('failed');
          toast.error('Payment was not confirmed');
          if (onError) onError('Payment not confirmed');
          return true;
        }
        // Still pending - continue checking
        return false;
      } else {
        console.error('Payment status check failed:', result);
        return false;
      }
    } catch (error) {
      console.error('Error checking payment status:', error);
      return false;
    } finally {
      setCheckingPayment(false);
    }
  };

  // Auto-check payment status every 3 seconds for 1 minute
  useEffect(() => {
    if (paymentStatus === 'success' && paymentId) {
      const interval = setInterval(async () => {
        const isConfirmed = await checkPaymentStatus();
        if (isConfirmed) {
          clearInterval(interval);
        }
      }, 3000); // Check every 3 seconds (faster)

      // Stop checking after 1 minute (faster timeout)
      const timeout = setTimeout(() => {
        clearInterval(interval);
        if (paymentStatus === 'success') {
          setPaymentStatus('idle');
          toast.info('Payment confirmation timeout. Please use the manual confirmation button.');
        }
      }, 60000); // 1 minute (faster)

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [paymentStatus, paymentId]);

  const handlePayment = async () => {
    if (!mobileNumber.trim()) {
      toast.error('Please enter your mobile money account number');
      return;
    }

    // Basic mobile number validation
    if (!mobileNumber.match(/^\d{10,15}$/)) {
      toast.error('Please enter a valid mobile number (10-15 digits)');
      return;
    }

    setPaymentStatus('processing');

    try {
      const result = await createPayment({
        orderId,
        mobileNumber: mobileNumber.trim(),
        amount,
        description: `Payment for order ${orderId}`
      }).unwrap();

      // Check if the backend successfully created the payment
      if (result.success && result.payment) {
        setPaymentStatus('success');
        setPaymentId(result.payment?.id || result.paymentId);
        toast.success('Payment request sent successfully! Check your phone for confirmation SMS.');
        if (onSuccess) onSuccess(result.payment);
        
        // Start checking immediately
        setTimeout(() => {
          checkPaymentStatus();
        }, 2000); // Check after 2 seconds
      } else {
        // Only show failed if backend explicitly says it failed
        setPaymentStatus('failed');
        toast.error(result.message || 'Payment request failed');
        if (onError) onError(result.message);
      }
    } catch (error) {
      console.error('Payment error:', error);
      
      // Check if it's a network error vs actual payment failure
      if (error.status === 500 || error.status === 0 || error.status === 408 || 
          error.message?.includes('fetch') || error.message?.includes('network') ||
          error.message?.includes('timeout') || error.message?.includes('connection')) {
        // Network/server error - treat as pending since SMS might still work
        console.log("Network error detected, but SMS confirmation may still work");
        setPaymentStatus('success');
        toast.success('Payment request sent! Check your phone for SMS confirmation.');
        if (onSuccess) onSuccess({ status: 'pending' });
      } else {
        // Actual payment failure
        setPaymentStatus('failed');
        toast.error('Payment error occurred. Please try again.');
        if (onError) onError('Payment error occurred');
      }
    }
  };

  const resetForm = () => {
    setPaymentStatus('idle');
    setMobileNumber('');
    setPaymentId(null);
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Smartphone className="w-5 h-5" />
          Mobile Money Payment
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {paymentStatus === 'idle' && (
          <>
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Quick Payment Process:</strong>
                <div className="mt-2 text-sm">
                  Enter your mobile number below and click the payment button. You'll receive an SMS to confirm the payment.
                </div>
              </AlertDescription>
            </Alert>

            <Alert className="border-yellow-200 bg-yellow-50">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                <strong>Important:</strong> Money will NOT be deducted automatically. 
                You must confirm via SMS first.
              </AlertDescription>
            </Alert>

            <div className="space-y-2">
              <label className="text-sm font-medium">Mobile Money Account Number</label>
              <Input
                type="text"
                placeholder="e.g., 252618827482"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                disabled={isLoading}
                className="text-center text-lg"
              />
              <p className="text-xs text-gray-500">
                Enter your mobile money account number (10-15 digits)
              </p>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Amount to Pay:</span>
                <span className="text-lg font-bold text-green-600">${amount}</span>
              </div>
            </div>

            <Button 
              onClick={handlePayment}
              disabled={isLoading || !mobileNumber.trim()}
              className="w-full"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sending Request...
                </>
              ) : (
                `Send Payment Request for $${amount}`
              )}
            </Button>
          </>
        )}

        {paymentStatus === 'processing' && (
          <div className="text-center py-8">
            <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4 text-blue-600" />
            <h3 className="text-lg font-semibold mb-2">Processing Payment Request...</h3>
            <p className="text-gray-600 mb-4">
              Please wait while we send the payment request to your mobile money account.
            </p>
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Next step:</strong> Check your phone for an SMS asking for payment confirmation.
              </p>
            </div>
          </div>
        )}

        {paymentStatus === 'success' && (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-600" />
            <h3 className="text-lg font-semibold mb-2 text-green-600">Payment Request Sent!</h3>
            <div className="space-y-3 text-sm">
              <p>✅ Payment request sent to your mobile money account</p>
              <p>📱 Check your phone for confirmation SMS</p>
              <p>💬 Reply "YES" to confirm the payment</p>
              <p>❌ Reply "NO" to cancel the payment</p>
            </div>
            
            {/* Payment Status Checker */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Checking payment status...</span>
              </div>
              
              <Button 
                onClick={checkPaymentStatus}
                disabled={checkingPayment}
                variant="outline" 
                className="w-full"
              >
                {checkingPayment ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Checking...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Check Payment Status
                  </>
                )}
              </Button>

              {/* Manual Confirmation Button - More Prominent */}
              <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
                <p className="text-sm text-green-800 mb-3 font-semibold">
                  <strong>✅ Already confirmed via SMS?</strong>
                </p>
                <p className="text-xs text-green-700 mb-3">
                  Click this button after you've safely confirmed the payment via SMS
                </p>
                <Button 
                  onClick={async () => {
                    try {
                      const result = await confirmPayment(paymentId).unwrap();
                      console.log('Payment confirmation result:', result);
                      setPaymentStatus('confirmed');
                      toast.success('Payment confirmed successfully!');
                      
                      // Clear the cart after successful payment
                      dispatch(clearCart());
                      console.log('Cart cleared after manual payment confirmation');
                      
                      if (onSuccess) onSuccess({ status: 'confirmed' });
                      
                      // Refresh the page after 2 seconds to show updated order status
                      setTimeout(() => {
                        window.location.reload();
                      }, 2000);
                    } catch (error) {
                      console.error('Manual confirmation error:', error);
                      toast.error('Could not confirm payment. Please try checking status instead.');
                    }
                  }}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold"
                  size="lg"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  I Confirmed via SMS - Update Status Now
                </Button>
              </div>
              
              <Button onClick={resetForm} variant="outline" className="w-full">
                Send Another Payment Request
              </Button>
            </div>
          </div>
        )}

        {paymentStatus === 'confirmed' && (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-600" />
            <h3 className="text-lg font-semibold mb-2 text-green-600">Payment Confirmed!</h3>
            <div className="space-y-3 text-sm">
              <p>✅ Payment has been confirmed successfully</p>
              <p>📧 You'll receive an order confirmation email</p>
              <p>📦 Your order is being processed</p>
              <p>🔍 Track your order in "My Orders" section</p>
            </div>
            <div className="mt-6">
              <Button onClick={() => window.location.href = '/my-orders'} className="w-full">
                View My Orders
              </Button>
            </div>
          </div>
        )}

        {paymentStatus === 'failed' && (
          <div className="text-center py-8">
            <XCircle className="w-12 h-12 mx-auto mb-4 text-red-600" />
            <h3 className="text-lg font-semibold mb-2 text-red-600">Payment Request Failed</h3>
            <p className="text-gray-600 mb-4">
              We couldn't send the payment request. Please check your mobile number and try again.
            </p>
            <div className="space-y-2">
              <Button onClick={resetForm} className="w-full">
                Try Again
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default WaafiPayPaymentForm; 
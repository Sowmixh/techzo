import { useState } from 'react';
import { CreditCard, CheckCircle, Clock, XCircle, Download, DollarSign } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { toast } from 'sonner@2.0.3';

export default function CustomerPayments() {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedGateway, setSelectedGateway] = useState('razorpay');
  const [processing, setProcessing] = useState(false);

  const [payments] = useState([
    {
      id: 'PAY-001',
      orderRef: 'ORD-2025-001',
      item: 'Smart Refrigerator',
      amount: '$1,299',
      gateway: 'Razorpay',
      status: 'success',
      date: '2025-01-05',
      txnId: 'TXN123456789',
    },
    {
      id: 'PAY-002',
      orderRef: 'ORD-2025-002',
      item: 'Washing Machine',
      amount: '$799',
      gateway: 'Google Pay',
      status: 'success',
      date: '2025-01-10',
      txnId: 'TXN123456790',
    },
    {
      id: 'PAY-003',
      orderRef: 'SRV-001',
      item: 'Service Fee - Refrigerator',
      amount: '$89',
      gateway: 'PayPal',
      status: 'pending',
      date: '2025-01-12',
      txnId: 'TXN123456791',
    },
  ]);

  const paymentGateways = [
    { id: 'razorpay', name: 'Razorpay', logo: '💳' },
    { id: 'paytm', name: 'Paytm', logo: '📱' },
    { id: 'phonepe', name: 'PhonePe', logo: '☎️' },
    { id: 'googlepay', name: 'Google Pay', logo: '🔵' },
    { id: 'paypal', name: 'PayPal', logo: '🅿️' },
  ];

  const handlePayment = async () => {
    setProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const success = Math.random() > 0.1; // 90% success rate
    
    if (success) {
      toast.success('Payment successful!', {
        description: 'Your payment has been processed successfully.',
      });
      setShowPaymentModal(false);
    } else {
      toast.error('Payment failed!', {
        description: 'Please try again or use a different payment method.',
      });
    }
    setProcessing(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return CheckCircle;
      case 'pending': return Clock;
      case 'failed': return XCircle;
      default: return Clock;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-500';
      case 'pending': return 'bg-orange-500';
      case 'failed': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">Payments</h1>
          <p className="text-gray-600">Manage your payment history and methods</p>
        </div>
        <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
          <DialogTrigger asChild>
            <Button className="bg-[#0047FF] hover:bg-[#0038CC] rounded-xl">
              <CreditCard className="w-4 h-4 mr-2" />
              Make Payment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl" aria-describedby={undefined}>
            <DialogHeader>
              <DialogTitle>Payment Checkout</DialogTitle>
            </DialogHeader>
            <div className="space-y-6 py-4">
              {/* Order Summary */}
              <Card className="bg-gradient-to-br from-[#0047FF]/10 to-[#0066FF]/10 rounded-2xl p-6 border-0">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-700">Order Total</span>
                  <span className="text-3xl text-[#0047FF]">$649.00</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>$649.00</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax</span>
                    <span>$0.00</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between text-gray-900">
                    <span>Total Amount</span>
                    <span>$649.00</span>
                  </div>
                </div>
              </Card>

              {/* Payment Method Selection */}
              <div>
                <Label className="mb-3 block">Select Payment Gateway</Label>
                <RadioGroup value={selectedGateway} onValueChange={setSelectedGateway} className="space-y-3">
                  {paymentGateways.map((gateway) => (
                    <label
                      key={gateway.id}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedGateway === gateway.id
                          ? 'border-[#0047FF] bg-[#0047FF]/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <RadioGroupItem value={gateway.id} id={gateway.id} />
                      <div className="flex items-center gap-3 flex-1">
                        <span className="text-3xl">{gateway.logo}</span>
                        <span className="text-gray-900">{gateway.name}</span>
                      </div>
                    </label>
                  ))}
                </RadioGroup>
              </div>

              {/* Card Details (Mock) */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    className="rounded-xl mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input
                      id="expiry"
                      placeholder="MM/YY"
                      className="rounded-xl mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      className="rounded-xl mt-1"
                      type="password"
                    />
                  </div>
                </div>
              </div>

              {/* Pay Button */}
              <Button
                onClick={handlePayment}
                disabled={processing}
                className="w-full bg-green-600 hover:bg-green-700 rounded-xl"
              >
                {processing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    <DollarSign className="w-4 h-4 mr-2" />
                    Pay $649.00
                  </>
                )}
              </Button>
              <p className="text-center text-gray-500 text-sm">
                🔒 Secure payment powered by {paymentGateways.find(g => g.id === selectedGateway)?.name}
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Payment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-gray-600">Successful</p>
              <p className="text-2xl text-gray-900">$2,098</p>
            </div>
          </div>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-gray-600">Pending</p>
              <p className="text-2xl text-gray-900">$89</p>
            </div>
          </div>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-gray-600">Total Transactions</p>
              <p className="text-2xl text-gray-900">3</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Payment History */}
      <div>
        <h2 className="text-xl text-gray-900 mb-4">Transaction History</h2>
        <div className="space-y-4">
          {payments.map((payment) => {
            const StatusIcon = getStatusIcon(payment.status);
            return (
              <Card key={payment.id} className="rounded-2xl border-0 shadow-sm p-6">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#0047FF]/10 to-[#0066FF]/10 rounded-2xl flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-[#0047FF]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-1">{payment.item}</h3>
                      <p className="text-gray-600 text-sm mb-2">
                        {payment.gateway} • {payment.date}
                      </p>
                      <p className="text-gray-500 text-sm">
                        Transaction ID: {payment.txnId}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-2xl text-[#0047FF] mb-1">{payment.amount}</p>
                      <Badge className={`${getStatusColor(payment.status)} text-white capitalize`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {payment.status}
                      </Badge>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-xl">
                      <Download className="w-4 h-4 mr-2" />
                      Invoice
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
import { useState } from 'react';
import { DollarSign, CheckCircle, Clock, Download } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

export default function AdminPayments() {
  const [searchTerm, setSearchTerm] = useState('');

  const payments = [
    { id: 'PAY-001', orderRef: 'ORD-2025-001', customer: 'Alice Johnson', amount: '$1,299', gateway: 'Razorpay', status: 'success', date: '2025-01-05' },
    { id: 'PAY-002', orderRef: 'ORD-2025-002', customer: 'Bob Smith', amount: '$799', gateway: 'Google Pay', status: 'success', date: '2025-01-10' },
    { id: 'PAY-003', orderRef: 'SRV-001', customer: 'Carol Davis', amount: '$89', gateway: 'PayPal', status: 'pending', date: '2025-01-12' },
    { id: 'PAY-004', orderRef: 'ORD-2025-004', customer: 'David Wilson', amount: '$299', gateway: 'PhonePe', status: 'success', date: '2025-01-13' },
  ];

  const filteredPayments = payments.filter(payment =>
    payment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.orderRef.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRevenue = payments.filter(p => p.status === 'success').reduce((sum, p) => sum + parseFloat(p.amount.replace('$', '').replace(',', '')), 0);

  const getStatusColor = (status: string) => {
    return status === 'success' ? 'bg-green-500' : 'bg-orange-500';
  };

  const getStatusIcon = (status: string) => {
    return status === 'success' ? CheckCircle : Clock;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">Payments</h1>
        <p className="text-gray-600">Manage transactions and refunds</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Total Revenue</p>
          <p className="text-3xl text-green-600">${totalRevenue.toLocaleString()}</p>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Successful</p>
          <p className="text-3xl text-gray-900">{payments.filter(p => p.status === 'success').length}</p>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Pending</p>
          <p className="text-3xl text-orange-600">{payments.filter(p => p.status === 'pending').length}</p>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Total Transactions</p>
          <p className="text-3xl text-gray-900">{payments.length}</p>
        </Card>
      </div>

      {/* Search */}
      <Input
        placeholder="Search transactions..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="rounded-xl"
      />

      {/* Payments Table */}
      <Card className="rounded-2xl border-0 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-gray-700">Transaction ID</th>
                <th className="px-6 py-4 text-left text-gray-700">Order Ref</th>
                <th className="px-6 py-4 text-left text-gray-700">Customer</th>
                <th className="px-6 py-4 text-left text-gray-700">Amount</th>
                <th className="px-6 py-4 text-left text-gray-700">Gateway</th>
                <th className="px-6 py-4 text-left text-gray-700">Status</th>
                <th className="px-6 py-4 text-left text-gray-700">Date</th>
                <th className="px-6 py-4 text-left text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredPayments.map((payment) => {
                const StatusIcon = getStatusIcon(payment.status);
                return (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900">{payment.id}</td>
                    <td className="px-6 py-4 text-gray-600">{payment.orderRef}</td>
                    <td className="px-6 py-4 text-gray-900">{payment.customer}</td>
                    <td className="px-6 py-4 text-[#0047FF]">{payment.amount}</td>
                    <td className="px-6 py-4 text-gray-600">{payment.gateway}</td>
                    <td className="px-6 py-4">
                      <Badge className={`${getStatusColor(payment.status)} text-white capitalize`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {payment.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{payment.date}</td>
                    <td className="px-6 py-4">
                      <Button variant="outline" size="sm" className="rounded-xl">
                        <Download className="w-4 h-4 mr-1" />
                        Export
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

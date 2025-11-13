import { useState } from 'react';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export default function AdminOrders() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const orders = [
    { id: 'ORD-2025-001', customer: 'Alice Johnson', item: 'Smart Refrigerator', price: '$1,299', status: 'delivered', date: '2025-01-05' },
    { id: 'ORD-2025-002', customer: 'Bob Smith', item: 'Washing Machine', price: '$799', status: 'shipped', date: '2025-01-10' },
    { id: 'ORD-2025-003', customer: 'Carol Davis', item: 'Air Conditioner', price: '$649', status: 'ordered', date: '2025-01-12' },
    { id: 'ORD-2025-004', customer: 'David Wilson', item: 'Microwave Oven', price: '$299', status: 'ordered', date: '2025-01-13' },
  ];

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.item.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return CheckCircle;
      case 'shipped': return Truck;
      case 'ordered': return Clock;
      default: return Package;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-500';
      case 'shipped': return 'bg-blue-500';
      case 'ordered': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">Orders</h1>
        <p className="text-gray-600">Manage all customer orders</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Total Orders</p>
          <p className="text-3xl text-gray-900">{orders.length}</p>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Delivered</p>
          <p className="text-3xl text-green-600">{orders.filter(o => o.status === 'delivered').length}</p>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">In Transit</p>
          <p className="text-3xl text-blue-600">{orders.filter(o => o.status === 'shipped').length}</p>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Pending</p>
          <p className="text-3xl text-orange-600">{orders.filter(o => o.status === 'ordered').length}</p>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <Input
          placeholder="Search orders..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 rounded-xl"
        />
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48 rounded-xl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="ordered">Ordered</SelectItem>
            <SelectItem value="shipped">Shipped</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Orders Table */}
      <Card className="rounded-2xl border-0 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-gray-700">Order ID</th>
                <th className="px-6 py-4 text-left text-gray-700">Customer</th>
                <th className="px-6 py-4 text-left text-gray-700">Item</th>
                <th className="px-6 py-4 text-left text-gray-700">Price</th>
                <th className="px-6 py-4 text-left text-gray-700">Status</th>
                <th className="px-6 py-4 text-left text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredOrders.map((order) => {
                const StatusIcon = getStatusIcon(order.status);
                return (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900">{order.id}</td>
                    <td className="px-6 py-4 text-gray-900">{order.customer}</td>
                    <td className="px-6 py-4 text-gray-600">{order.item}</td>
                    <td className="px-6 py-4 text-[#0047FF]">{order.price}</td>
                    <td className="px-6 py-4">
                      <Badge className={`${getStatusColor(order.status)} text-white capitalize`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {order.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{order.date}</td>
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

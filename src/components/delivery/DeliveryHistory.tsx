import { useState } from 'react';
import { CheckCircle, Package, Calendar, DollarSign } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';

export default function DeliveryHistory() {
  const [searchTerm, setSearchTerm] = useState('');

  const completedDeliveries = [
    {
      id: 'DEL-100',
      orderId: 'ORD-2025-001',
      customer: 'David Wilson',
      address: '321 Maple Dr, San Francisco',
      item: 'Smart Refrigerator',
      completedDate: '2025-01-11',
      earnings: '$45',
    },
    {
      id: 'DEL-099',
      orderId: 'ORD-2024-999',
      customer: 'Emily Brown',
      address: '654 Birch Ln, San Francisco',
      item: 'Washing Machine',
      completedDate: '2025-01-10',
      earnings: '$35',
    },
    {
      id: 'DEL-098',
      orderId: 'ORD-2024-998',
      customer: 'Frank Miller',
      address: '987 Cedar Ave, San Francisco',
      item: 'Air Conditioner',
      completedDate: '2025-01-09',
      earnings: '$40',
    },
    {
      id: 'DEL-097',
      orderId: 'ORD-2024-997',
      customer: 'Grace Lee',
      address: '147 Spruce St, San Francisco',
      item: 'Microwave Oven',
      completedDate: '2025-01-08',
      earnings: '$25',
    },
  ];

  const filteredDeliveries = completedDeliveries.filter(delivery =>
    delivery.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    delivery.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
    delivery.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalDeliveries = completedDeliveries.length;
  const totalEarnings = completedDeliveries.reduce((sum, d) => sum + parseInt(d.earnings.replace('$', '')), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">Delivery History</h1>
        <p className="text-gray-600">View all your completed deliveries</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-gray-600">Total Deliveries</p>
              <p className="text-2xl text-gray-900">{totalDeliveries}</p>
            </div>
          </div>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-gray-600">Total Earnings</p>
              <p className="text-2xl text-gray-900">${totalEarnings}</p>
            </div>
          </div>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-gray-600">Average per Delivery</p>
              <p className="text-2xl text-gray-900">${(totalEarnings / totalDeliveries).toFixed(0)}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search */}
      <Input
        placeholder="Search by customer, item, or ID..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="rounded-xl"
      />

      {/* Delivery History */}
      <div className="space-y-4">
        {filteredDeliveries.map((delivery) => (
          <Card key={delivery.id} className="rounded-2xl border-0 shadow-sm p-6">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 bg-gradient-to-br from-[#0047FF]/10 to-[#0066FF]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Package className="w-6 h-6 text-[#0047FF]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1">{delivery.customer}</h3>
                  <p className="text-gray-600 text-sm mb-2">{delivery.item}</p>
                  <p className="text-gray-500 text-sm mb-2">{delivery.address}</p>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{delivery.completedDate}</span>
                    <span>•</span>
                    <span>ID: {delivery.id}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-2xl text-green-600 mb-1">{delivery.earnings}</p>
                  <Badge className="bg-green-500 text-white">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Delivered
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredDeliveries.length === 0 && (
        <Card className="rounded-2xl border-0 shadow-sm p-12 text-center">
          <p className="text-gray-600">No deliveries found matching your search</p>
        </Card>
      )}
    </div>
  );
}

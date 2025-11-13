import { useState } from 'react';
import { Package, Truck, CheckCircle, Clock, MapPin, Phone, Wrench } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export default function CustomerOrders() {
  const [orders] = useState([
    {
      id: 'ORD-2025-001',
      item: 'Smart Refrigerator',
      price: '$1,299',
      status: 'delivered',
      orderDate: '2025-01-05',
      deliveryDate: '2025-01-08',
      image: '🧊',
      trackingId: 'TRK123456',
    },
    {
      id: 'ORD-2025-002',
      item: 'Washing Machine',
      price: '$799',
      status: 'shipped',
      orderDate: '2025-01-10',
      expectedDelivery: '2025-01-15',
      image: '🌀',
      trackingId: 'TRK123457',
      agent: 'John Delivery',
      agentPhone: '+1 555-0123',
    },
    {
      id: 'ORD-2025-003',
      item: 'Air Conditioner',
      price: '$649',
      status: 'ordered',
      orderDate: '2025-01-12',
      expectedDelivery: '2025-01-18',
      image: '❄️',
      trackingId: 'TRK123458',
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-500';
      case 'shipped': return 'bg-blue-500';
      case 'ordered': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return CheckCircle;
      case 'shipped': return Truck;
      case 'ordered': return Clock;
      default: return Package;
    }
  };

  const activeOrders = orders.filter(o => o.status !== 'delivered');
  const pastOrders = orders.filter(o => o.status === 'delivered');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">My Orders</h1>
        <p className="text-gray-600">Track and manage your appliance orders</p>
      </div>

      <Tabs defaultValue="active" className="w-full">
        <TabsList>
          <TabsTrigger value="active">Active Orders ({activeOrders.length})</TabsTrigger>
          <TabsTrigger value="past">Past Orders ({pastOrders.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="mt-6 space-y-4">
          {activeOrders.map((order) => {
            const StatusIcon = getStatusIcon(order.status);
            return (
              <Card key={order.id} className="rounded-2xl border-0 shadow-sm p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Product Image */}
                  <div className="w-24 h-24 bg-gradient-to-br from-[#0047FF]/10 to-[#0066FF]/10 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0">
                    {order.image}
                  </div>

                  {/* Order Details */}
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-xl text-gray-900 mb-1">{order.item}</h3>
                        <p className="text-gray-600">Order ID: {order.id}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl text-[#0047FF] mb-1">{order.price}</p>
                        <Badge className={`${getStatusColor(order.status)} text-white capitalize`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {order.status}
                        </Badge>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="grid md:grid-cols-3 gap-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${order.status === 'ordered' ? 'bg-[#0047FF]' : 'bg-green-500'} rounded-full flex items-center justify-center`}>
                          <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-gray-900">Ordered</p>
                          <p className="text-gray-600 text-sm">{order.orderDate}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${order.status === 'shipped' || order.status === 'delivered' ? 'bg-green-500' : 'bg-gray-300'} rounded-full flex items-center justify-center`}>
                          <Truck className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-gray-900">Shipped</p>
                          <p className="text-gray-600 text-sm">
                            {order.status === 'shipped' ? 'In Transit' : order.status === 'delivered' ? 'Completed' : 'Pending'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${order.status === 'delivered' ? 'bg-green-500' : 'bg-gray-300'} rounded-full flex items-center justify-center`}>
                          <Package className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-gray-900">Delivered</p>
                          <p className="text-gray-600 text-sm">{order.expectedDelivery}</p>
                        </div>
                      </div>
                    </div>

                    {/* Delivery Agent Info */}
                    {order.agent && (
                      <div className="bg-blue-50 rounded-xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <MapPin className="w-5 h-5 text-[#0047FF]" />
                          <div>
                            <p className="text-gray-900">Delivery Agent: {order.agent}</p>
                            <p className="text-gray-600 text-sm">Tracking: {order.trackingId}</p>
                          </div>
                        </div>
                        <Button variant="outline" className="rounded-xl">
                          <Phone className="w-4 h-4 mr-2" />
                          Call Agent
                        </Button>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3">
                      <Button className="bg-[#0047FF] hover:bg-[#0038CC] rounded-xl">
                        Track Order
                      </Button>
                      <Button variant="outline" className="rounded-xl">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="past" className="mt-6 space-y-4">
          {pastOrders.map((order) => (
            <Card key={order.id} className="rounded-2xl border-0 shadow-sm p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="w-24 h-24 bg-gradient-to-br from-[#0047FF]/10 to-[#0066FF]/10 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0">
                  {order.image}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl text-gray-900 mb-1">{order.item}</h3>
                      <p className="text-gray-600">Delivered on {order.deliveryDate}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl text-[#0047FF]">{order.price}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button className="bg-[#0047FF] hover:bg-[#0038CC] rounded-xl">
                      <Wrench className="w-4 h-4 mr-2" />
                      Request Service
                    </Button>
                    <Button variant="outline" className="rounded-xl">
                      Rate & Review
                    </Button>
                    <Button variant="outline" className="rounded-xl">
                      Buy Again
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
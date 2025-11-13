import { useState } from 'react';
import { MapPin, Phone, Navigation, CheckCircle, Package } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { toast } from 'sonner@2.0.3';

export default function DeliveryActive() {
  const [deliveries, setDeliveries] = useState([
    {
      id: 'DEL-001',
      orderId: 'ORD-2025-002',
      customer: 'Alice Johnson',
      phone: '+1 555-0123',
      address: '123 Oak Street, Apartment 4B, San Francisco, CA 94102',
      item: 'Smart Refrigerator',
      weight: '180 lbs',
      status: 'in-transit',
      pickupTime: '9:00 AM',
      deliveryWindow: '2:00 PM - 4:00 PM',
    },
    {
      id: 'DEL-002',
      orderId: 'ORD-2025-003',
      customer: 'Bob Smith',
      phone: '+1 555-0124',
      address: '456 Pine Avenue, Unit 12, San Francisco, CA 94103',
      item: 'Washing Machine',
      weight: '150 lbs',
      status: 'pending',
      pickupTime: '10:30 AM',
      deliveryWindow: '4:30 PM - 6:30 PM',
    },
    {
      id: 'DEL-003',
      orderId: 'ORD-2025-004',
      customer: 'Carol Davis',
      phone: '+1 555-0125',
      address: '789 Elm Boulevard, San Francisco, CA 94104',
      item: 'Air Conditioner',
      weight: '95 lbs',
      status: 'pending',
      pickupTime: '11:00 AM',
      deliveryWindow: '3:00 PM - 5:00 PM',
    },
  ]);

  const [deliveryNotes, setDeliveryNotes] = useState('');

  const handleMarkDelivered = (deliveryId: string) => {
    setDeliveries(deliveries.filter(d => d.id !== deliveryId));
    toast.success('Delivery marked as complete!', {
      description: 'Customer will be notified',
    });
    setDeliveryNotes('');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-transit': return 'bg-blue-500';
      case 'pending': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">Active Deliveries</h1>
        <p className="text-gray-600">Manage your current delivery route</p>
      </div>

      <div className="space-y-4">
        {deliveries.map((delivery) => (
          <Card key={delivery.id} className="rounded-2xl border-0 shadow-sm p-6">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Delivery Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-[#0047FF]/10 to-[#0066FF]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Package className="w-10 h-10 text-[#0047FF]" />
              </div>

              {/* Delivery Details */}
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl text-gray-900">{delivery.customer}</h3>
                      <Badge className={`${getStatusColor(delivery.status)} text-white capitalize`}>
                        {delivery.status === 'in-transit' ? 'In Transit' : 'Pending Pickup'}
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-1">{delivery.item} ({delivery.weight})</p>
                    <p className="text-gray-500 text-sm">Order: {delivery.orderId} • Delivery: {delivery.id}</p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-gray-600 text-sm">Delivery Address</p>
                      <p className="text-gray-900">{delivery.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-gray-600 text-sm">Customer Phone</p>
                      <p className="text-gray-900">{delivery.phone}</p>
                    </div>
                  </div>
                </div>

                {/* Time Slots */}
                <div className="flex gap-4 p-4 bg-blue-50 rounded-xl">
                  <div>
                    <p className="text-gray-600 text-sm">Pickup Time</p>
                    <p className="text-gray-900">{delivery.pickupTime}</p>
                  </div>
                  <div className="border-l border-blue-200 pl-4">
                    <p className="text-gray-600 text-sm">Delivery Window</p>
                    <p className="text-gray-900">{delivery.deliveryWindow}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-green-600 hover:bg-green-700 rounded-xl">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Mark Delivered
                      </Button>
                    </DialogTrigger>
                    <DialogContent aria-describedby={undefined}>
                      <DialogHeader>
                        <DialogTitle>Confirm Delivery</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <p className="text-gray-600">
                          Please confirm that the delivery to <span className="text-gray-900">{delivery.customer}</span> has been completed.
                        </p>
                        <div>
                          <Label htmlFor="notes">Delivery Notes (Optional)</Label>
                          <Textarea
                            id="notes"
                            placeholder="Add any notes about the delivery..."
                            className="rounded-xl mt-1"
                            rows={4}
                            value={deliveryNotes}
                            onChange={(e) => setDeliveryNotes(e.target.value)}
                          />
                        </div>
                        <div className="flex gap-3">
                          <Button
                            onClick={() => handleMarkDelivered(delivery.id)}
                            className="flex-1 bg-green-600 hover:bg-green-700 rounded-xl"
                          >
                            Confirm Delivery
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button variant="outline" className="rounded-xl">
                    <Navigation className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                  <Button variant="outline" className="rounded-xl">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Customer
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {deliveries.length === 0 && (
        <Card className="rounded-2xl border-0 shadow-sm p-12 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl text-gray-900 mb-2">All Deliveries Completed!</h3>
          <p className="text-gray-600">Great job! No active deliveries at the moment.</p>
        </Card>
      )}
    </div>
  );
}
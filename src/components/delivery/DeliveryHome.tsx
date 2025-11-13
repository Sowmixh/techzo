import { Truck, Package, CheckCircle, DollarSign } from 'lucide-react';
import { Card } from '../ui/card';
import type { User } from '../../App';

interface DeliveryHomeProps {
  user: User;
}

export default function DeliveryHome({ user }: DeliveryHomeProps) {
  const stats = [
    { icon: Truck, label: 'Active Deliveries', value: '4', color: 'bg-blue-500' },
    { icon: Package, label: 'Pending Pickup', value: '2', color: 'bg-orange-500' },
    { icon: CheckCircle, label: 'Delivered Today', value: '8', color: 'bg-green-500' },
    { icon: DollarSign, label: "Today's Earnings", value: '$180', color: 'bg-purple-500' },
  ];

  const todayRoute = [
    { stop: 1, customer: 'Alice Johnson', address: '123 Oak St', item: 'Smart Refrigerator', status: 'in-transit' },
    { stop: 2, customer: 'Bob Smith', address: '456 Pine Ave', item: 'Washing Machine', status: 'pending' },
    { stop: 3, customer: 'Carol Davis', address: '789 Elm Blvd', item: 'Air Conditioner', status: 'pending' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#0047FF] to-[#0066FF] rounded-3xl p-8 text-white">
        <h1 className="text-3xl mb-2">Welcome, {user.name}! 🚚</h1>
        <p className="text-white/90">You have 4 active deliveries on your route</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-6 rounded-2xl border-0 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-gray-600">{stat.label}</p>
                <p className="text-2xl text-gray-900">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Today's Route */}
      <Card className="rounded-2xl border-0 shadow-sm p-6">
        <h2 className="text-xl text-gray-900 mb-6">Today's Delivery Route</h2>
        <div className="space-y-4">
          {todayRoute.map((delivery) => (
            <div key={delivery.stop} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <div className={`w-12 h-12 ${delivery.status === 'in-transit' ? 'bg-blue-500' : 'bg-gray-300'} rounded-full flex items-center justify-center text-white`}>
                {delivery.stop}
              </div>
              <div className="flex-1">
                <p className="text-gray-900">{delivery.customer}</p>
                <p className="text-gray-600 text-sm">{delivery.address}</p>
                <p className="text-gray-500 text-sm">{delivery.item}</p>
              </div>
              <div>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  delivery.status === 'in-transit' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'bg-gray-200 text-gray-700'
                }`}>
                  {delivery.status === 'in-transit' ? 'In Transit' : 'Pending'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Performance */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <h3 className="text-xl text-gray-900 mb-4">This Week</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Deliveries Completed</span>
              <span className="text-gray-900">32</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Earnings</span>
              <span className="text-gray-900">$720</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">On-Time Rate</span>
              <span className="text-gray-900">97%</span>
            </div>
          </div>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6 bg-gradient-to-br from-green-50 to-green-100">
          <h3 className="text-xl text-gray-900 mb-2">Weekly Goal</h3>
          <p className="text-gray-600 mb-4">Complete 40 deliveries to earn a $100 bonus!</p>
          <div className="w-full bg-white rounded-full h-3 mb-2">
            <div className="bg-green-600 h-3 rounded-full" style={{ width: '80%' }}></div>
          </div>
          <p className="text-sm text-gray-600">32 of 40 deliveries completed</p>
        </Card>
      </div>
    </div>
  );
}
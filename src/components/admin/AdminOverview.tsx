import { Users, Wrench, Package, DollarSign, TrendingUp, AlertCircle } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export default function AdminOverview() {
  const stats = [
    { icon: Users, label: 'Total Users', value: '2,547', change: '+12%', color: 'bg-blue-500' },
    { icon: Wrench, label: 'Active Technicians', value: '87', change: '+5%', color: 'bg-green-500' },
    { icon: Package, label: 'Active Orders', value: '156', change: '+8%', color: 'bg-purple-500' },
    { icon: DollarSign, label: 'Revenue (MTD)', value: '$94,230', change: '+18%', color: 'bg-orange-500' },
  ];

  const pendingVerifications = [
    { name: 'John Smith', type: 'Technician', submitted: '2 hours ago', documents: 3 },
    { name: 'Sarah Johnson', type: 'Technician', submitted: '5 hours ago', documents: 4 },
    { name: 'Mike Davis', type: 'Delivery Agent', submitted: '1 day ago', documents: 2 },
  ];

  const recentActivity = [
    { action: 'New order placed', user: 'Alice Johnson', time: '5 min ago' },
    { action: 'Service completed', user: 'Tech: Mike Anderson', time: '12 min ago' },
    { action: 'Payment received', user: 'Bob Smith - $799', time: '25 min ago' },
    { action: 'Delivery completed', user: 'Agent: Carol Lee', time: '1 hour ago' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">Overview</h1>
        <p className="text-gray-600">Platform statistics and key metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-6 rounded-2xl border-0 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                <TrendingUp className="w-3 h-3 mr-1" />
                {stat.change}
              </Badge>
            </div>
            <p className="text-gray-600 mb-1">{stat.label}</p>
            <p className="text-3xl text-gray-900">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pending Verifications */}
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl text-gray-900">Pending Verifications</h2>
            <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
              {pendingVerifications.length}
            </Badge>
          </div>
          <div className="space-y-4">
            {pendingVerifications.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-orange-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-200 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 text-orange-700" />
                  </div>
                  <div>
                    <p className="text-gray-900">{item.name}</p>
                    <p className="text-gray-600 text-sm">{item.type} • {item.submitted}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="rounded-xl">
                  Review
                </Button>
              </div>
            ))}
          </div>
          <Button className="w-full mt-4 bg-[#0047FF] hover:bg-[#0038CC] rounded-xl">
            View All Verifications
          </Button>
        </Card>

        {/* Recent Activity */}
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <h2 className="text-xl text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, idx) => (
              <div key={idx} className="flex items-start gap-3 pb-4 border-b border-gray-200 last:border-0">
                <div className="w-2 h-2 bg-[#0047FF] rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-gray-900">{activity.action}</p>
                  <p className="text-gray-600 text-sm">{activity.user}</p>
                </div>
                <span className="text-gray-500 text-sm">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="rounded-2xl border-0 shadow-sm p-6">
        <h2 className="text-xl text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <Button className="bg-[#0047FF] hover:bg-[#0038CC] rounded-xl">
            <Users className="w-4 h-4 mr-2" />
            Add User
          </Button>
          <Button variant="outline" className="rounded-xl">
            <Wrench className="w-4 h-4 mr-2" />
            Verify Technician
          </Button>
          <Button variant="outline" className="rounded-xl">
            <Package className="w-4 h-4 mr-2" />
            View Orders
          </Button>
          <Button variant="outline" className="rounded-xl">
            <DollarSign className="w-4 h-4 mr-2" />
            Process Refund
          </Button>
        </div>
      </Card>
    </div>
  );
}

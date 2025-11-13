import { Card } from '../ui/card';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, DollarSign, Package } from 'lucide-react';

export default function AdminAnalytics() {
  const revenueData = [
    { month: 'Jul', revenue: 45000 },
    { month: 'Aug', revenue: 52000 },
    { month: 'Sep', revenue: 61000 },
    { month: 'Oct', revenue: 68000 },
    { month: 'Nov', revenue: 74000 },
    { month: 'Dec', revenue: 82000 },
    { month: 'Jan', revenue: 94230 },
  ];

  const ordersData = [
    { month: 'Jul', orders: 120 },
    { month: 'Aug', orders: 145 },
    { month: 'Sep', orders: 168 },
    { month: 'Oct', orders: 192 },
    { month: 'Nov', orders: 215 },
    { month: 'Dec', orders: 238 },
    { month: 'Jan', orders: 276 },
  ];

  const categoryData = [
    { name: 'Refrigerators', value: 35 },
    { name: 'Washing Machines', value: 28 },
    { name: 'Air Conditioners', value: 22 },
    { name: 'Microwaves', value: 15 },
  ];

  const COLORS = ['#0047FF', '#0066FF', '#4D8FFF', '#99BFFF'];

  const stats = [
    { icon: DollarSign, label: 'Revenue Growth', value: '+18%', subtext: 'vs last month', color: 'bg-green-500' },
    { icon: Users, label: 'New Users', value: '+247', subtext: 'this month', color: 'bg-blue-500' },
    { icon: Package, label: 'Orders', value: '+32%', subtext: 'increase', color: 'bg-purple-500' },
    { icon: TrendingUp, label: 'Avg Order Value', value: '$342', subtext: '+12% growth', color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">Analytics</h1>
        <p className="text-gray-600">Business insights and performance metrics</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-6 rounded-2xl border-0 shadow-sm">
            <div className="flex items-center gap-4 mb-3">
              <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
            <p className="text-3xl text-gray-900 mb-1">{stat.value}</p>
            <p className="text-gray-500 text-sm">{stat.subtext}</p>
          </Card>
        ))}
      </div>

      {/* Revenue Chart */}
      <Card className="rounded-2xl border-0 shadow-sm p-6">
        <h2 className="text-xl text-gray-900 mb-6">Revenue by Month</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="revenue" fill="#0047FF" name="Revenue ($)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Orders Trend */}
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <h2 className="text-xl text-gray-900 mb-6">Orders Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={ordersData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="orders" stroke="#0047FF" strokeWidth={2} name="Orders" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Category Distribution */}
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <h2 className="text-xl text-gray-900 mb-6">Sales by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

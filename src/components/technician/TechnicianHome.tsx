import { Briefcase, DollarSign, CheckCircle, Clock } from 'lucide-react';
import { Card } from '../ui/card';
import type { User } from '../../App';

interface TechnicianHomeProps {
  user: User;
}

export default function TechnicianHome({ user }: TechnicianHomeProps) {
  const stats = [
    { icon: Briefcase, label: 'Active Jobs', value: '5', color: 'bg-blue-500' },
    { icon: Clock, label: 'Pending Jobs', value: '3', color: 'bg-orange-500' },
    { icon: CheckCircle, label: 'Completed', value: '47', color: 'bg-green-500' },
    { icon: DollarSign, label: 'Earnings', value: '$4,230', color: 'bg-purple-500' },
  ];

  const recentJobs = [
    { customer: 'Alice Johnson', appliance: 'Smart Refrigerator', status: 'scheduled', time: 'Today 2:00 PM' },
    { customer: 'Bob Smith', appliance: 'Washing Machine', status: 'in-progress', time: 'Today 4:30 PM' },
    { customer: 'Carol Davis', appliance: 'Air Conditioner', status: 'scheduled', time: 'Tomorrow 10:00 AM' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#0047FF] to-[#0066FF] rounded-3xl p-8 text-white">
        <h1 className="text-3xl mb-2">Welcome, {user.name}! 🔧</h1>
        <p className="text-white/90">You have 5 active jobs assigned today</p>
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

      {/* Today's Schedule */}
      <Card className="rounded-2xl border-0 shadow-sm p-6">
        <h2 className="text-xl text-gray-900 mb-6">Today's Schedule</h2>
        <div className="space-y-4">
          {recentJobs.map((job, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#0047FF] rounded-full flex items-center justify-center text-white">
                  {job.customer.charAt(0)}
                </div>
                <div>
                  <p className="text-gray-900">{job.customer}</p>
                  <p className="text-gray-600 text-sm">{job.appliance}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-gray-900">{job.time}</p>
                <span className={`text-sm ${job.status === 'in-progress' ? 'text-blue-600' : 'text-gray-600'}`}>
                  {job.status === 'in-progress' ? 'In Progress' : 'Scheduled'}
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
              <span className="text-gray-600">Jobs Completed</span>
              <span className="text-gray-900">12</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Earnings</span>
              <span className="text-gray-900">$1,080</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Average Rating</span>
              <span className="text-gray-900">4.9 ⭐</span>
            </div>
          </div>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6 bg-gradient-to-br from-green-50 to-green-100">
          <h3 className="text-xl text-gray-900 mb-2">Performance Bonus</h3>
          <p className="text-gray-600 mb-4">Complete 15 jobs this week to earn a $200 bonus!</p>
          <div className="w-full bg-white rounded-full h-3 mb-2">
            <div className="bg-green-600 h-3 rounded-full" style={{ width: '80%' }}></div>
          </div>
          <p className="text-sm text-gray-600">12 of 15 jobs completed</p>
        </Card>
      </div>
    </div>
  );
}

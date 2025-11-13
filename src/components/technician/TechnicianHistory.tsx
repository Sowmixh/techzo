import { useState } from 'react';
import { CheckCircle, DollarSign, Calendar, Star, Download } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';

export default function TechnicianHistory() {
  const [searchTerm, setSearchTerm] = useState('');

  const completedJobs = [
    {
      id: 'SRV-003',
      customer: 'David Wilson',
      appliance: 'Microwave Oven',
      issue: 'Display not working',
      completedDate: '2025-01-02',
      payment: '$75',
      rating: 5,
      review: 'Excellent service! Very professional and quick.',
    },
    {
      id: 'SRV-002',
      customer: 'Emily Brown',
      appliance: 'Dishwasher',
      issue: 'Water not draining',
      completedDate: '2024-12-28',
      payment: '$85',
      rating: 5,
      review: 'Great work, fixed the issue perfectly.',
    },
    {
      id: 'SRV-006',
      customer: 'Frank Miller',
      appliance: 'Air Conditioner',
      issue: 'Poor cooling performance',
      completedDate: '2024-12-20',
      payment: '$120',
      rating: 4,
      review: 'Good service, arrived on time.',
    },
    {
      id: 'SRV-007',
      customer: 'Grace Lee',
      appliance: 'Washing Machine',
      issue: 'Leaking water',
      completedDate: '2024-12-15',
      payment: '$95',
      rating: 5,
      review: 'Very knowledgeable and helpful!',
    },
  ];

  const filteredJobs = completedJobs.filter(job =>
    job.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.appliance.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalEarnings = completedJobs.reduce((sum, job) => sum + parseInt(job.payment.replace('$', '')), 0);
  const averageRating = (completedJobs.reduce((sum, job) => sum + job.rating, 0) / completedJobs.length).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">Service History</h1>
        <p className="text-gray-600">View all your completed jobs and earnings</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-gray-600">Total Jobs</p>
              <p className="text-2xl text-gray-900">{completedJobs.length}</p>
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
            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
              <Star className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-gray-600">Average Rating</p>
              <p className="text-2xl text-gray-900">{averageRating} ⭐</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search */}
      <div className="flex gap-4">
        <Input
          placeholder="Search by customer, appliance, or ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="rounded-xl"
        />
        <Button variant="outline" className="rounded-xl">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Job History */}
      <div className="space-y-4">
        {filteredJobs.map((job) => (
          <Card key={job.id} className="rounded-2xl border-0 shadow-sm p-6">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl text-gray-900 mb-1">{job.customer}</h3>
                    <p className="text-gray-600 mb-1">{job.appliance} - {job.issue}</p>
                    <p className="text-gray-500 text-sm">Job ID: {job.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl text-green-600 mb-1">{job.payment}</p>
                    <Badge className="bg-green-500 text-white">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Completed
                    </Badge>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-wrap gap-6 p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-gray-600 text-sm">Completed Date</p>
                      <p className="text-gray-900">{job.completedDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-orange-400" />
                    <div>
                      <p className="text-gray-600 text-sm">Rating</p>
                      <p className="text-gray-900">{job.rating} / 5</p>
                    </div>
                  </div>
                </div>

                {/* Review */}
                {job.review && (
                  <div className="p-4 bg-blue-50 rounded-xl">
                    <p className="text-gray-600 text-sm mb-1">Customer Review</p>
                    <p className="text-gray-900">"{job.review}"</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3">
                  <Button variant="outline" className="rounded-xl">
                    View Details
                  </Button>
                  <Button variant="outline" className="rounded-xl">
                    <Download className="w-4 h-4 mr-2" />
                    Invoice
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <Card className="rounded-2xl border-0 shadow-sm p-12 text-center">
          <p className="text-gray-600">No jobs found matching your search</p>
        </Card>
      )}
    </div>
  );
}

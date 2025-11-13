import { useState } from 'react';
import { MapPin, Phone, Calendar, CheckCircle, X, Navigation } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

export default function TechnicianJobs() {
  const [jobs, setJobs] = useState([
    {
      id: 'SRV-001',
      customer: 'Alice Johnson',
      phone: '+1 555-0123',
      address: '123 Oak Street, San Francisco, CA 94102',
      appliance: 'Smart Refrigerator',
      issue: 'Not cooling properly',
      status: 'pending',
      requestDate: '2025-01-10',
      scheduledDate: '2025-01-15',
      scheduledTime: '2:00 PM',
      payment: '$89',
    },
    {
      id: 'SRV-004',
      customer: 'Bob Smith',
      phone: '+1 555-0124',
      address: '456 Pine Avenue, San Francisco, CA 94103',
      appliance: 'Washing Machine',
      issue: 'Making loud noise during spin cycle',
      status: 'accepted',
      requestDate: '2025-01-11',
      scheduledDate: '2025-01-15',
      scheduledTime: '4:30 PM',
      payment: '$79',
    },
    {
      id: 'SRV-005',
      customer: 'Carol Davis',
      phone: '+1 555-0125',
      address: '789 Elm Boulevard, San Francisco, CA 94104',
      appliance: 'Air Conditioner',
      issue: 'Not turning on',
      status: 'pending',
      requestDate: '2025-01-12',
      scheduledDate: '2025-01-16',
      scheduledTime: '10:00 AM',
      payment: '$99',
    },
  ]);

  const handleAcceptJob = (jobId: string) => {
    setJobs(jobs.map(job => 
      job.id === jobId ? { ...job, status: 'accepted' } : job
    ));
    toast.success('Job accepted successfully!');
  };

  const handleRejectJob = (jobId: string) => {
    setJobs(jobs.filter(job => job.id !== jobId));
    toast.success('Job declined');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted': return 'bg-blue-500';
      case 'pending': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">Assigned Jobs</h1>
        <p className="text-gray-600">Manage your service requests</p>
      </div>

      <div className="space-y-4">
        {jobs.map((job) => (
          <Card key={job.id} className="rounded-2xl border-0 shadow-sm p-6">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Customer Info */}
              <div className="flex-1 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl text-gray-900">{job.customer}</h3>
                      <Badge className={`${getStatusColor(job.status)} text-white capitalize`}>
                        {job.status}
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-1">{job.appliance} - {job.issue}</p>
                    <p className="text-gray-500 text-sm">Request ID: {job.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl text-[#0047FF]">{job.payment}</p>
                    <p className="text-gray-600 text-sm">Service Fee</p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-gray-600 text-sm">Address</p>
                      <p className="text-gray-900">{job.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-gray-600 text-sm">Phone</p>
                      <p className="text-gray-900">{job.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-gray-600 text-sm">Scheduled Date</p>
                      <p className="text-gray-900">{job.scheduledDate}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-gray-600 text-sm">Time Slot</p>
                      <p className="text-gray-900">{job.scheduledTime}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                  {job.status === 'pending' && (
                    <>
                      <Button 
                        onClick={() => handleAcceptJob(job.id)}
                        className="bg-green-600 hover:bg-green-700 rounded-xl"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Accept Job
                      </Button>
                      <Button 
                        onClick={() => handleRejectJob(job.id)}
                        variant="outline" 
                        className="rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Decline
                      </Button>
                    </>
                  )}
                  {job.status === 'accepted' && (
                    <>
                      <Button className="bg-[#0047FF] hover:bg-[#0038CC] rounded-xl">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Mark Complete
                      </Button>
                      <Button variant="outline" className="rounded-xl">
                        <Navigation className="w-4 h-4 mr-2" />
                        Get Directions
                      </Button>
                    </>
                  )}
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

      {jobs.length === 0 && (
        <Card className="rounded-2xl border-0 shadow-sm p-12 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl text-gray-900 mb-2">No Jobs Available</h3>
          <p className="text-gray-600">New job assignments will appear here</p>
        </Card>
      )}
    </div>
  );
}

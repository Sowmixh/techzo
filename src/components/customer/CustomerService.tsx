import { useState } from 'react';
import { Wrench, Calendar, Clock, CheckCircle, User, Phone, MapPin, Upload } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

export default function CustomerService() {
  const [serviceRequests, setServiceRequests] = useState([
    {
      id: 'SRV-001',
      appliance: 'Smart Refrigerator',
      issue: 'Not cooling properly',
      status: 'accepted',
      requestDate: '2025-01-10',
      scheduledDate: '2025-01-15',
      technician: 'Mike Johnson',
      technicianPhone: '+1 555-0199',
      image: '🧊',
    },
    {
      id: 'SRV-002',
      appliance: 'Washing Machine',
      issue: 'Making loud noise during spin cycle',
      status: 'pending',
      requestDate: '2025-01-12',
      image: '🌀',
    },
    {
      id: 'SRV-003',
      appliance: 'Microwave Oven',
      issue: 'Display not working',
      status: 'completed',
      requestDate: '2024-12-28',
      completedDate: '2025-01-02',
      technician: 'Sarah Tech',
      image: '🔥',
    },
  ]);

  const [newRequest, setNewRequest] = useState({
    appliance: '',
    issue: '',
    preferredDate: '',
    preferredTime: '',
  });

  const handleSubmitRequest = () => {
    if (!newRequest.appliance || !newRequest.issue) {
      toast.error('Please fill in all required fields');
      return;
    }

    const request = {
      id: `SRV-${String(serviceRequests.length + 1).padStart(3, '0')}`,
      appliance: newRequest.appliance,
      issue: newRequest.issue,
      status: 'pending',
      requestDate: new Date().toISOString().split('T')[0],
      image: '🔧',
    };

    setServiceRequests([request, ...serviceRequests]);
    setNewRequest({ appliance: '', issue: '', preferredDate: '', preferredTime: '' });
    toast.success('Service request submitted successfully!');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'accepted': return 'bg-blue-500';
      case 'pending': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">Service Requests</h1>
          <p className="text-gray-600">Request and track technician visits</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-[#0047FF] hover:bg-[#0038CC] rounded-xl">
              <Wrench className="w-4 h-4 mr-2" />
              New Request
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl" aria-describedby={undefined}>
            <DialogHeader>
              <DialogTitle>Request Technician Service</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="appliance">Appliance Type</Label>
                <Select value={newRequest.appliance} onValueChange={(val) => setNewRequest({ ...newRequest, appliance: val })}>
                  <SelectTrigger className="rounded-xl mt-1">
                    <SelectValue placeholder="Select appliance" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Smart Refrigerator">Smart Refrigerator</SelectItem>
                    <SelectItem value="Washing Machine">Washing Machine</SelectItem>
                    <SelectItem value="Air Conditioner">Air Conditioner</SelectItem>
                    <SelectItem value="Microwave Oven">Microwave Oven</SelectItem>
                    <SelectItem value="Dishwasher">Dishwasher</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="issue">Describe the Issue</Label>
                <Textarea
                  id="issue"
                  placeholder="Please describe the problem in detail..."
                  className="rounded-xl mt-1"
                  rows={4}
                  value={newRequest.issue}
                  onChange={(e) => setNewRequest({ ...newRequest, issue: e.target.value })}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input
                    id="date"
                    type="date"
                    className="rounded-xl mt-1"
                    value={newRequest.preferredDate}
                    onChange={(e) => setNewRequest({ ...newRequest, preferredDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="time">Preferred Time</Label>
                  <Select value={newRequest.preferredTime} onValueChange={(val) => setNewRequest({ ...newRequest, preferredTime: val })}>
                    <SelectTrigger className="rounded-xl mt-1">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="9am-12pm">9:00 AM - 12:00 PM</SelectItem>
                      <SelectItem value="12pm-3pm">12:00 PM - 3:00 PM</SelectItem>
                      <SelectItem value="3pm-6pm">3:00 PM - 6:00 PM</SelectItem>
                      <SelectItem value="6pm-9pm">6:00 PM - 9:00 PM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="photos">Upload Photos (Optional)</Label>
                <div className="mt-1 border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#0047FF] transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">Click to upload photos of the issue</p>
                  <p className="text-gray-400 text-sm mt-1">PNG, JPG up to 10MB</p>
                </div>
              </div>
              <Button onClick={handleSubmitRequest} className="w-full bg-[#0047FF] hover:bg-[#0038CC] rounded-xl">
                Submit Request
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Service Requests List */}
      <div className="space-y-4">
        {serviceRequests.map((request) => (
          <Card key={request.id} className="rounded-2xl border-0 shadow-sm p-6">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-[#0047FF]/10 to-[#0066FF]/10 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0">
                {request.image}
              </div>

              {/* Details */}
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl text-gray-900">{request.appliance}</h3>
                      <Badge className={`${getStatusColor(request.status)} text-white capitalize`}>
                        {request.status}
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-1">{request.issue}</p>
                    <p className="text-gray-500 text-sm">Request ID: {request.id} • {request.requestDate}</p>
                  </div>
                </div>

                {/* Technician Info */}
                {request.technician && request.status !== 'completed' && (
                  <div className="bg-blue-50 rounded-xl p-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[#0047FF] rounded-full flex items-center justify-center text-white">
                          <User className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-gray-900">Assigned Technician</p>
                          <p className="text-[#0047FF]">{request.technician}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" className="rounded-xl">
                          <Phone className="w-4 h-4 mr-2" />
                          Call
                        </Button>
                        <Button variant="outline" className="rounded-xl">
                          <MapPin className="w-4 h-4 mr-2" />
                          Track
                        </Button>
                      </div>
                    </div>
                    {request.scheduledDate && (
                      <div className="mt-3 flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>Scheduled for {request.scheduledDate}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Completion Info */}
                {request.status === 'completed' && (
                  <div className="bg-green-50 rounded-xl p-4 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <div>
                      <p className="text-gray-900">Service completed successfully</p>
                      <p className="text-gray-600 text-sm">Completed on {request.completedDate}</p>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3">
                  {request.status === 'pending' && (
                    <Button variant="outline" className="rounded-xl text-red-600 border-red-200 hover:bg-red-50">
                      Cancel Request
                    </Button>
                  )}
                  {request.status === 'completed' && (
                    <>
                      <Button className="bg-[#0047FF] hover:bg-[#0038CC] rounded-xl">
                        Rate Service
                      </Button>
                      <Button variant="outline" className="rounded-xl">
                        View Invoice
                      </Button>
                    </>
                  )}
                  <Button variant="outline" className="rounded-xl">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
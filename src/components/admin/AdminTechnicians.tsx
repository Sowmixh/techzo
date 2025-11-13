import { useState } from 'react';
import { CheckCircle, X, Eye } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { toast } from 'sonner@2.0.3';

export default function AdminTechnicians() {
  const [technicians, setTechnicians] = useState([
    {
      id: 'TECH-001',
      name: 'Mike Anderson',
      email: 'mike@email.com',
      phone: '+1 555-0199',
      specialization: 'Refrigeration & HVAC',
      experience: '8 years',
      certification: 'EPA Universal',
      status: 'verified',
      rating: 4.9,
      completedJobs: 47,
      documents: ['License.pdf', 'Certification.pdf', 'Insurance.pdf']
    },
    {
      id: 'TECH-002',
      name: 'Sarah Johnson',
      email: 'sarah@email.com',
      phone: '+1 555-0198',
      specialization: 'Electrical Appliances',
      experience: '5 years',
      certification: 'Master Electrician',
      status: 'pending',
      rating: 0,
      completedJobs: 0,
      documents: ['License.pdf', 'Certification.pdf', 'Insurance.pdf', 'Background Check.pdf']
    },
    {
      id: 'TECH-003',
      name: 'John Smith',
      email: 'john@email.com',
      phone: '+1 555-0197',
      specialization: 'General Appliances',
      experience: '3 years',
      certification: 'Appliance Repair Cert',
      status: 'pending',
      rating: 0,
      completedJobs: 0,
      documents: ['License.pdf', 'Certification.pdf']
    },
  ]);

  const handleApprove = (id: string) => {
    setTechnicians(technicians.map(t => t.id === id ? { ...t, status: 'verified' } : t));
    toast.success('Technician verified successfully!');
  };

  const handleReject = (id: string) => {
    setTechnicians(technicians.filter(t => t.id !== id));
    toast.success('Verification request rejected');
  };

  const getStatusColor = (status: string) => {
    return status === 'verified' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">Technicians</h1>
        <p className="text-gray-600">Manage and verify technician accounts</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Verified Technicians</p>
          <p className="text-3xl text-green-600">{technicians.filter(t => t.status === 'verified').length}</p>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Pending Verification</p>
          <p className="text-3xl text-orange-600">{technicians.filter(t => t.status === 'pending').length}</p>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Average Rating</p>
          <p className="text-3xl text-[#0047FF]">4.8 ⭐</p>
        </Card>
      </div>

      {/* Technicians List */}
      <div className="space-y-4">
        {technicians.map((tech) => (
          <Card key={tech.id} className="rounded-2xl border-0 shadow-sm p-6">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="w-20 h-20 bg-gradient-to-br from-[#0047FF] to-[#0066FF] rounded-full flex items-center justify-center text-white text-2xl flex-shrink-0">
                {tech.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl text-gray-900">{tech.name}</h3>
                      <Badge className={`${getStatusColor(tech.status)} hover:${getStatusColor(tech.status)} capitalize`}>
                        {tech.status}
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-1">{tech.specialization} • {tech.experience}</p>
                    <p className="text-gray-500 text-sm">{tech.email} • {tech.phone}</p>
                  </div>
                  {tech.status === 'verified' && (
                    <div className="text-right">
                      <p className="text-2xl text-gray-900 mb-1">{tech.rating} ⭐</p>
                      <p className="text-gray-600 text-sm">{tech.completedJobs} jobs</p>
                    </div>
                  )}
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-gray-600 text-sm mb-2">Certification: {tech.certification}</p>
                  <div className="flex flex-wrap gap-2">
                    {tech.documents.map((doc, idx) => (
                      <Badge key={idx} className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                        📄 {doc}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {tech.status === 'pending' && (
                    <>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="rounded-xl">
                            <Eye className="w-4 h-4 mr-2" />
                            Review Documents
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl" aria-describedby={undefined}>
                          <DialogHeader>
                            <DialogTitle>Technician Documents - {tech.name}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="space-y-3">
                              {tech.documents.map((doc, idx) => (
                                <div key={idx} className="p-4 border border-gray-200 rounded-xl">
                                  <p className="text-gray-900 mb-2">📄 {doc}</p>
                                  <div className="h-40 bg-gray-100 rounded-lg flex items-center justify-center">
                                    <p className="text-gray-500">Document Preview</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                            <div className="flex gap-3 pt-4">
                              <Button
                                onClick={() => handleApprove(tech.id)}
                                className="flex-1 bg-green-600 hover:bg-green-700 rounded-xl"
                              >
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Approve Verification
                              </Button>
                              <Button
                                onClick={() => handleReject(tech.id)}
                                variant="outline"
                                className="flex-1 rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                              >
                                <X className="w-4 h-4 mr-2" />
                                Reject
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button
                        onClick={() => handleApprove(tech.id)}
                        className="bg-green-600 hover:bg-green-700 rounded-xl"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Quick Approve
                      </Button>
                      <Button
                        onClick={() => handleReject(tech.id)}
                        variant="outline"
                        className="rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                    </>
                  )}
                  {tech.status === 'verified' && (
                    <Button variant="outline" className="rounded-xl">View Profile</Button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
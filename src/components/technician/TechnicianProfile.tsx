import { useState } from 'react';
import { User, Mail, Phone, MapPin, Save, Edit2, Award, DollarSign } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';

interface TechnicianProfileProps {
  user: UserType;
}

export default function TechnicianProfile({ user }: TechnicianProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone || '+1 555-0199',
    specialization: 'Refrigeration & HVAC',
    experience: '8 years',
    certification: 'EPA Universal Certified',
  });

  const handleSave = () => {
    toast.success('Profile updated successfully!');
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">Profile</h1>
          <p className="text-gray-600">Manage your technician information</p>
        </div>
        <Button
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className="bg-[#0047FF] hover:bg-[#0038CC] rounded-xl"
        >
          {isEditing ? (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </>
          ) : (
            <>
              <Edit2 className="w-4 h-4 mr-2" />
              Edit Profile
            </>
          )}
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="lg:col-span-1 rounded-2xl border-0 shadow-sm p-6">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-[#0047FF] to-[#0066FF] rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-4">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h3 className="text-xl text-gray-900 mb-1">{profile.name}</h3>
            <p className="text-gray-600 mb-4">{profile.specialization}</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                Verified
              </Badge>
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                Top Rated
              </Badge>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
            <div className="flex items-center gap-3 text-gray-600">
              <Mail className="w-5 h-5" />
              <span className="text-sm">{profile.email}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Phone className="w-5 h-5" />
              <span className="text-sm">{profile.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Award className="w-5 h-5" />
              <span className="text-sm">{profile.experience} experience</span>
            </div>
          </div>
        </Card>

        {/* Profile Form */}
        <Card className="lg:col-span-2 rounded-2xl border-0 shadow-sm p-6">
          <h3 className="text-xl text-gray-900 mb-6">Professional Information</h3>
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  disabled={!isEditing}
                  className="rounded-xl mt-1"
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  disabled={!isEditing}
                  className="rounded-xl mt-1"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  disabled={!isEditing}
                  className="rounded-xl mt-1"
                />
              </div>
              <div>
                <Label htmlFor="experience">Years of Experience</Label>
                <Input
                  id="experience"
                  value={profile.experience}
                  onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                  disabled={!isEditing}
                  className="rounded-xl mt-1"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="specialization">Specialization</Label>
                <Input
                  id="specialization"
                  value={profile.specialization}
                  onChange={(e) => setProfile({ ...profile, specialization: e.target.value })}
                  disabled={!isEditing}
                  className="rounded-xl mt-1"
                />
              </div>
              <div>
                <Label htmlFor="certification">Certification</Label>
                <Input
                  id="certification"
                  value={profile.certification}
                  onChange={(e) => setProfile({ ...profile, certification: e.target.value })}
                  disabled={!isEditing}
                  className="rounded-xl mt-1"
                />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Performance Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <div className="text-center">
            <p className="text-gray-600 mb-1">Total Jobs</p>
            <p className="text-3xl text-[#0047FF]">47</p>
          </div>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <div className="text-center">
            <p className="text-gray-600 mb-1">Average Rating</p>
            <p className="text-3xl text-[#0047FF]">4.9 ⭐</p>
          </div>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <div className="text-center">
            <p className="text-gray-600 mb-1">Total Earnings</p>
            <p className="text-3xl text-green-600">$4,230</p>
          </div>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <div className="text-center">
            <p className="text-gray-600 mb-1">Success Rate</p>
            <p className="text-3xl text-[#0047FF]">98%</p>
          </div>
        </Card>
      </div>

      {/* Account Settings */}
      <Card className="rounded-2xl border-0 shadow-sm p-6">
        <h3 className="text-xl text-gray-900 mb-6">Account Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-4 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Bank Account</p>
              <p className="text-gray-600 text-sm">Update your payment information</p>
            </div>
            <Button variant="outline" className="rounded-xl">Configure</Button>
          </div>
          <div className="flex items-center justify-between py-4 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Availability Schedule</p>
              <p className="text-gray-600 text-sm">Set your working hours</p>
            </div>
            <Button variant="outline" className="rounded-xl">Manage</Button>
          </div>
          <div className="flex items-center justify-between py-4">
            <div>
              <p className="text-gray-900">Document Verification</p>
              <p className="text-gray-600 text-sm">Upload certifications and licenses</p>
            </div>
            <Button variant="outline" className="rounded-xl">Upload</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

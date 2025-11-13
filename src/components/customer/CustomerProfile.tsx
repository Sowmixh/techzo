import { useState } from 'react';
import { User, Mail, Phone, MapPin, Save, Edit2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';

interface CustomerProfileProps {
  user: UserType;
}

export default function CustomerProfile({ user }: CustomerProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone || '+1 555-0100',
    address: '123 Main Street, Apartment 4B',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94102',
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
          <p className="text-gray-600">Manage your account information</p>
        </div>
        <Button
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className={isEditing ? 'bg-green-600 hover:bg-green-700' : 'bg-[#0047FF] hover:bg-[#0038CC]'}
          className="rounded-xl"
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
            <p className="text-gray-600 mb-4">{profile.email}</p>
            <div className="bg-green-100 text-green-700 px-4 py-2 rounded-xl inline-flex items-center gap-2">
              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
              Verified Account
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
              <MapPin className="w-5 h-5" />
              <span className="text-sm">{profile.city}, {profile.state}</span>
            </div>
          </div>
        </Card>

        {/* Profile Form */}
        <Card className="lg:col-span-2 rounded-2xl border-0 shadow-sm p-6">
          <h3 className="text-xl text-gray-900 mb-6">Personal Information</h3>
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
                <Label htmlFor="zipCode">ZIP Code</Label>
                <Input
                  id="zipCode"
                  value={profile.zipCode}
                  onChange={(e) => setProfile({ ...profile, zipCode: e.target.value })}
                  disabled={!isEditing}
                  className="rounded-xl mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="address">Street Address</Label>
              <Input
                id="address"
                value={profile.address}
                onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                disabled={!isEditing}
                className="rounded-xl mt-1"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={profile.city}
                  onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                  disabled={!isEditing}
                  className="rounded-xl mt-1"
                />
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  value={profile.state}
                  onChange={(e) => setProfile({ ...profile, state: e.target.value })}
                  disabled={!isEditing}
                  className="rounded-xl mt-1"
                />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Account Settings */}
      <Card className="rounded-2xl border-0 shadow-sm p-6">
        <h3 className="text-xl text-gray-900 mb-6">Account Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-4 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Email Notifications</p>
              <p className="text-gray-600 text-sm">Receive updates about orders and services</p>
            </div>
            <Button variant="outline" className="rounded-xl">Configure</Button>
          </div>
          <div className="flex items-center justify-between py-4 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Change Password</p>
              <p className="text-gray-600 text-sm">Update your account password</p>
            </div>
            <Button variant="outline" className="rounded-xl">Change</Button>
          </div>
          <div className="flex items-center justify-between py-4 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Two-Factor Authentication</p>
              <p className="text-gray-600 text-sm">Add an extra layer of security</p>
            </div>
            <Button variant="outline" className="rounded-xl">Enable</Button>
          </div>
          <div className="flex items-center justify-between py-4">
            <div>
              <p className="text-red-600">Delete Account</p>
              <p className="text-gray-600 text-sm">Permanently delete your account and data</p>
            </div>
            <Button variant="outline" className="rounded-xl text-red-600 border-red-200 hover:bg-red-50">Delete</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

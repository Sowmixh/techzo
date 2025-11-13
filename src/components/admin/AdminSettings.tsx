import { Save, Globe, Bell, Shield, Database } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { toast } from 'sonner@2.0.3';

export default function AdminSettings() {
  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Configure system settings</p>
      </div>

      {/* General Settings */}
      <Card className="rounded-2xl border-0 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <Globe className="w-6 h-6 text-[#0047FF]" />
          <h2 className="text-xl text-gray-900">General Settings</h2>
        </div>
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="siteName">Platform Name</Label>
              <Input id="siteName" defaultValue="TECHZO" className="rounded-xl mt-1" />
            </div>
            <div>
              <Label htmlFor="supportEmail">Support Email</Label>
              <Input id="supportEmail" defaultValue="support@techzo.com" className="rounded-xl mt-1" />
            </div>
          </div>
          <div>
            <Label htmlFor="tagline">Tagline</Label>
            <Input id="tagline" defaultValue="Smart Appliance Management — From Purchase to Service" className="rounded-xl mt-1" />
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card className="rounded-2xl border-0 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-6 h-6 text-[#0047FF]" />
          <h2 className="text-xl text-gray-900">Notifications</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Order Notifications</p>
              <p className="text-gray-600 text-sm">Notify admins of new orders</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Payment Alerts</p>
              <p className="text-gray-600 text-sm">Get alerts for payment transactions</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-gray-900">User Registration</p>
              <p className="text-gray-600 text-sm">Notify when new users sign up</p>
            </div>
            <Switch />
          </div>
        </div>
      </Card>

      {/* Security */}
      <Card className="rounded-2xl border-0 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-6 h-6 text-[#0047FF]" />
          <h2 className="text-xl text-gray-900">Security</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Two-Factor Authentication</p>
              <p className="text-gray-600 text-sm">Require 2FA for admin accounts</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Session Timeout</p>
              <p className="text-gray-600 text-sm">Auto logout after inactivity</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div>
            <Label htmlFor="timeout">Timeout Duration (minutes)</Label>
            <Input id="timeout" type="number" defaultValue="30" className="rounded-xl mt-1" />
          </div>
        </div>
      </Card>

      {/* System */}
      <Card className="rounded-2xl border-0 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <Database className="w-6 h-6 text-[#0047FF]" />
          <h2 className="text-xl text-gray-900">System</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Maintenance Mode</p>
              <p className="text-gray-600 text-sm">Put platform in maintenance mode</p>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Debug Mode</p>
              <p className="text-gray-600 text-sm">Enable detailed error logging</p>
            </div>
            <Switch />
          </div>
          <div className="flex gap-3 pt-3">
            <Button variant="outline" className="rounded-xl">Clear Cache</Button>
            <Button variant="outline" className="rounded-xl">Export Data</Button>
            <Button variant="outline" className="rounded-xl text-red-600 border-red-200 hover:bg-red-50">
              Reset System
            </Button>
          </div>
        </div>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} className="bg-[#0047FF] hover:bg-[#0038CC] rounded-xl">
          <Save className="w-4 h-4 mr-2" />
          Save All Settings
        </Button>
      </div>
    </div>
  );
}

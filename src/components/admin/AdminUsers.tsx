import { useState } from 'react';
import { Search, UserX, Mail, Phone } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  
  const [users, setUsers] = useState([
    { id: '1', name: 'Alice Johnson', email: 'alice@email.com', phone: '+1 555-0123', role: 'customer', status: 'active', joined: '2024-12-15' },
    { id: '2', name: 'Bob Smith', email: 'bob@email.com', phone: '+1 555-0124', role: 'customer', status: 'active', joined: '2024-12-20' },
    { id: '3', name: 'Mike Anderson', email: 'mike@email.com', phone: '+1 555-0199', role: 'technician', status: 'active', joined: '2024-11-10' },
    { id: '4', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+1 555-0198', role: 'technician', status: 'pending', joined: '2025-01-12' },
    { id: '5', name: 'Carol Lee', email: 'carol@email.com', phone: '+1 555-0150', role: 'delivery_agent', status: 'active', joined: '2024-10-05' },
    { id: '6', name: 'David Wilson', email: 'david@email.com', phone: '+1 555-0125', role: 'customer', status: 'inactive', joined: '2024-09-12' },
  ]);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const handleDeactivate = (userId: string) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: 'inactive' } : u));
    toast.success('User deactivated');
  };

  const handleActivate = (userId: string) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: 'active' } : u));
    toast.success('User activated');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'inactive': return 'bg-red-100 text-red-700';
      case 'pending': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'customer': return 'Customer';
      case 'technician': return 'Technician';
      case 'delivery_agent': return 'Delivery Agent';
      case 'admin': return 'Admin';
      default: return role;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">Users</h1>
        <p className="text-gray-600">Manage all platform users</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Total Users</p>
          <p className="text-3xl text-gray-900">{users.length}</p>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Active</p>
          <p className="text-3xl text-green-600">{users.filter(u => u.status === 'active').length}</p>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Pending</p>
          <p className="text-3xl text-orange-600">{users.filter(u => u.status === 'pending').length}</p>
        </Card>
        <Card className="rounded-2xl border-0 shadow-sm p-6">
          <p className="text-gray-600 mb-1">Inactive</p>
          <p className="text-3xl text-red-600">{users.filter(u => u.status === 'inactive').length}</p>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 rounded-xl"
          />
        </div>
        <Select value={filterRole} onValueChange={setFilterRole}>
          <SelectTrigger className="w-48 rounded-xl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="customer">Customer</SelectItem>
            <SelectItem value="technician">Technician</SelectItem>
            <SelectItem value="delivery_agent">Delivery Agent</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Users Table */}
      <Card className="rounded-2xl border-0 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-gray-700">User</th>
                <th className="px-6 py-4 text-left text-gray-700">Contact</th>
                <th className="px-6 py-4 text-left text-gray-700">Role</th>
                <th className="px-6 py-4 text-left text-gray-700">Status</th>
                <th className="px-6 py-4 text-left text-gray-700">Joined</th>
                <th className="px-6 py-4 text-left text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#0047FF] rounded-full flex items-center justify-center text-white">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-gray-900">{user.name}</p>
                        <p className="text-gray-600 text-sm">ID: {user.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="w-4 h-4" />
                        {user.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4" />
                        {user.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                      {getRoleLabel(user.role)}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge className={`${getStatusColor(user.status)} hover:${getStatusColor(user.status)} capitalize`}>
                      {user.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{user.joined}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {user.status === 'active' ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeactivate(user.id)}
                          className="rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                        >
                          <UserX className="w-4 h-4 mr-1" />
                          Deactivate
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleActivate(user.id)}
                          className="rounded-xl"
                        >
                          Activate
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No users found</p>
        </div>
      )}
    </div>
  );
}

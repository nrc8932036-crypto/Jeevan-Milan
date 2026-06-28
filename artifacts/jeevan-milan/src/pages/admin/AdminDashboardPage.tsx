import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { useGetAdminStats, getGetAdminStatsQueryKey, useListAdminUsers, getListAdminUsersQueryKey, useLogoutUser } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Users, UserPlus, Crown, LogOut, CheckCircle2 } from "lucide-react";

export default function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const logoutMutation = useLogoutUser();

  const { data: stats } = useGetAdminStats({
    query: { queryKey: getGetAdminStatsQueryKey() }
  });

  const { data: usersData } = useListAdminUsers({}, {
    query: { queryKey: getListAdminUsersQueryKey({}) }
  });

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        logout();
        setLocation("/admin/login");
      }
    });
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-zinc-950 text-zinc-400 flex flex-col fixed inset-y-0 left-0">
        <div className="p-6 border-b border-zinc-800">
          <div className="flex items-center gap-2 text-white mb-1">
            <ShieldCheck className="h-6 w-6" />
            <span className="font-bold text-lg">JM Admin</span>
          </div>
          <div className="text-xs">Secure Portal</div>
        </div>
        <div className="flex-1 py-6 space-y-2 px-4">
          <div className="bg-zinc-900 text-white px-4 py-3 rounded-lg flex items-center gap-3">
            <Users className="h-5 w-5" />
            <span className="font-medium">Dashboard</span>
          </div>
        </div>
        <div className="p-4 border-t border-zinc-800">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-zinc-400 hover:text-white hover:bg-zinc-900" 
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 flex-1 p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-900">Platform Overview</h1>
          <p className="text-zinc-500 mt-1">Manage users, view statistics, and monitor platform health.</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Card className="border-zinc-200 shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-700 rounded-lg">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500">Total Users</p>
                <h3 className="text-2xl font-bold text-zinc-900">{stats?.totalUsers || 0}</h3>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-zinc-200 shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-emerald-100 text-emerald-700 rounded-lg">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500">Verified Profiles</p>
                <h3 className="text-2xl font-bold text-zinc-900">{stats?.verifiedUsers || 0}</h3>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-zinc-200 shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-amber-100 text-amber-700 rounded-lg">
                <Crown className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500">Premium Members</p>
                <h3 className="text-2xl font-bold text-zinc-900">{stats?.premiumUsers || 0}</h3>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-zinc-200 shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-purple-100 text-purple-700 rounded-lg">
                <UserPlus className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500">New This Month</p>
                <h3 className="text-2xl font-bold text-zinc-900">{stats?.newThisMonth || 0}</h3>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Users Table */}
        <Card className="border-zinc-200 shadow-sm">
          <CardHeader className="border-b border-zinc-100 bg-white">
            <CardTitle className="text-lg text-zinc-900">Recent Users</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-zinc-50">
                <TableRow>
                  <TableHead className="text-zinc-600 font-medium">Name</TableHead>
                  <TableHead className="text-zinc-600 font-medium">Email</TableHead>
                  <TableHead className="text-zinc-600 font-medium">Gender</TableHead>
                  <TableHead className="text-zinc-600 font-medium">Status</TableHead>
                  <TableHead className="text-zinc-600 font-medium text-right">Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usersData?.users?.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell className="font-medium text-zinc-900">{u.firstName} {u.lastName}</TableCell>
                    <TableCell className="text-zinc-600">{u.email}</TableCell>
                    <TableCell className="text-zinc-600 capitalize">{u.gender}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {u.isEmailVerified ? (
                          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">Verified</Badge>
                        ) : (
                          <Badge variant="outline" className="bg-zinc-100 text-zinc-600 border-zinc-200">Pending</Badge>
                        )}
                        {u.isPremium && (
                          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">Premium</Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-zinc-500">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
                {!usersData?.users?.length && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-zinc-500">
                      No users found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

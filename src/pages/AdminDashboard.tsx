import { useState } from 'react';
import { useApplications } from '@/context/ApplicationContext';
import { Layout } from '@/components/layout/Layout';
import { StatCard } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  FileText,
  RefreshCw,
  CheckCircle,
  Clock,
  XCircle,
  LayoutDashboard,
  Eye,
  Heart,
  Baby,
  Stethoscope,
  AlertTriangle,
  Car,
  GraduationCap,
} from 'lucide-react';
import { Application, ApplicationStatus, ClaimType } from '@/types';
import { toast } from '@/hooks/use-toast';

const claimTypeIcons: Record<ClaimType, React.ComponentType<{ className?: string }>> = {
  marriage: Heart,
  maternity: Baby,
  medical: Stethoscope,
  accident: AlertTriangle,
  vehicle: Car,
  education: GraduationCap,
  employment: FileText,
};

export default function AdminDashboard() {
  const { applications, getStats, updateApplicationStatus } = useApplications();
  const stats = getStats();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ApplicationStatus>('all');

  const filteredApplications = applications.filter((app) => {
    const matchesSearch = app.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusUpdate = (id: string, status: ApplicationStatus, remarks?: string) => {
    updateApplicationStatus(id, status, remarks);
    toast({
      title: 'Application Updated',
      description: `Application ${id} has been ${status}.`,
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Manage and review welfare applications
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <StatCard
            title="Total Applications"
            value={stats.totalApplications}
            icon={LayoutDashboard}
            variant="primary"
            className="animate-fade-in"
          />
          <StatCard
            title="Claims"
            value={stats.totalClaims}
            icon={FileText}
            className="animate-fade-in"
          />
          <StatCard
            title="Renewals"
            value={stats.totalRenewals}
            icon={RefreshCw}
            className="animate-fade-in"
          />
          <StatCard
            title="Approved"
            value={stats.approved}
            icon={CheckCircle}
            variant="success"
            className="animate-fade-in"
          />
          <StatCard
            title="Pending"
            value={stats.pending}
            icon={Clock}
            variant="warning"
            className="animate-fade-in"
          />
          <StatCard
            title="Rejected"
            value={stats.rejected}
            icon={XCircle}
            variant="destructive"
            className="animate-fade-in"
          />
        </div>

        {/* Claims by Type */}
        <Card className="mb-8 animate-fade-in">
          <CardHeader>
            <CardTitle>Claims by Category</CardTitle>
            <CardDescription>Distribution of claims across different categories</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
              {Object.entries(stats.claimsByType).map(([type, count]) => {
                const Icon = claimTypeIcons[type as ClaimType] || FileText;
                return (
                  <div key={type} className="text-center p-4 bg-muted/50 rounded-lg">
                    <Icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <p className="text-2xl font-bold">{count}</p>
                    <p className="text-xs text-muted-foreground capitalize">{type}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Applications Management */}
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>Application Management</CardTitle>
            <CardDescription>Review and process submitted applications</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Input
                placeholder="Search by Application ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="sm:max-w-xs"
              />
              <Tabs value={statusFilter} onValueChange={(v) => setStatusFilter(v as typeof statusFilter)}>
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="pending">Pending</TabsTrigger>
                  <TabsTrigger value="approved">Approved</TabsTrigger>
                  <TabsTrigger value="rejected">Rejected</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Application ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredApplications.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No applications found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredApplications.map((app) => (
                      <TableRow key={app.id}>
                        <TableCell className="font-medium">{app.id}</TableCell>
                        <TableCell className="capitalize">{app.applicationType}</TableCell>
                        <TableCell className="capitalize">{app.claimType || '-'}</TableCell>
                        <TableCell>{app.createdDate}</TableCell>
                        <TableCell>
                          <StatusBadge status={app.status} />
                        </TableCell>
                        <TableCell className="text-right">
                          <AdminActionDialog
                            application={app}
                            onStatusUpdate={handleStatusUpdate}
                          />
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

function AdminActionDialog({
  application,
  onStatusUpdate,
}: {
  application: Application;
  onStatusUpdate: (id: string, status: ApplicationStatus, remarks?: string) => void;
}) {
  const [remarks, setRemarks] = useState(application.remarks || '');
  const [isOpen, setIsOpen] = useState(false);

  const handleAction = (status: ApplicationStatus) => {
    onStatusUpdate(application.id, status, remarks);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm">
          <Eye className="w-4 h-4 mr-1" />
          Review
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Review Application</DialogTitle>
          <DialogDescription>{application.id}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Current Status</span>
            <StatusBadge status={application.status} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Type</span>
            <span className="capitalize font-medium">{application.applicationType}</span>
          </div>
          {application.claimType && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Category</span>
              <span className="capitalize font-medium">{application.claimType}</span>
            </div>
          )}

          <div className="pt-2 border-t">
            <span className="text-sm text-muted-foreground">Form Data</span>
            <div className="mt-2 space-y-1 max-h-40 overflow-y-auto">
              {Object.entries(application.formData).map(([key, value]) => (
                <div key={key} className="flex justify-between text-sm">
                  <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                  <span className="text-right max-w-[200px] truncate">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {application.documents.length > 0 && (
            <div className="pt-2 border-t">
              <span className="text-sm text-muted-foreground">Documents ({application.documents.length})</span>
              <div className="mt-2 space-y-1">
                {application.documents.map((doc) => (
                  <div key={doc.id} className="flex items-center gap-2 text-sm">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <span>{doc.fileName}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 border-t">
            <label className="text-sm text-muted-foreground">Admin Remarks</label>
            <Textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Add remarks (optional)"
              className="mt-2"
              rows={3}
            />
          </div>
        </div>

        <DialogFooter className="flex gap-2 sm:gap-0">
          <Button
            variant="destructive"
            onClick={() => handleAction('rejected')}
            disabled={application.status === 'rejected'}
          >
            <XCircle className="w-4 h-4 mr-2" />
            Reject
          </Button>
          <Button
            variant="default"
            onClick={() => handleAction('approved')}
            disabled={application.status === 'approved'}
            className="bg-success hover:bg-success/90"
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Approve
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

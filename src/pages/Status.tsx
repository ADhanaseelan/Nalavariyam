import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useApplications } from '@/context/ApplicationContext';
import { Layout } from '@/components/layout/Layout';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, FileText, Eye } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Application } from '@/types';

export default function Status() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getApplicationsByUser } = useApplications();
  
  const userApplications = user ? getApplicationsByUser(user.id) : [];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <Button
            variant="ghost"
            onClick={() => navigate('/dashboard')}
            className="mb-4 -ml-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold text-foreground">Application Status</h1>
          <p className="text-muted-foreground mt-1">
            Track all your submitted claims and renewals
          </p>
        </div>

        {/* Applications Table */}
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>Your Applications</CardTitle>
            <CardDescription>
              {userApplications.length} application(s) found
            </CardDescription>
          </CardHeader>
          <CardContent>
            {userApplications.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No applications found. Start by submitting a new claim or renewal.</p>
                <div className="flex gap-4 justify-center mt-6">
                  <Button variant="outline" onClick={() => navigate('/claim/select')}>
                    New Claim
                  </Button>
                  <Button onClick={() => navigate('/renewal')}>
                    Renewal
                  </Button>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Application ID</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Submitted Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Remarks</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userApplications.map((app) => (
                      <TableRow key={app.id}>
                        <TableCell className="font-medium">{app.id}</TableCell>
                        <TableCell className="capitalize">{app.applicationType}</TableCell>
                        <TableCell className="capitalize">{app.claimType || '-'}</TableCell>
                        <TableCell>{app.createdDate}</TableCell>
                        <TableCell>
                          <StatusBadge status={app.status} />
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate">
                          {app.remarks || '-'}
                        </TableCell>
                        <TableCell className="text-right">
                          <ApplicationDetailsDialog application={app} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

function ApplicationDetailsDialog({ application }: { application: Application }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm">
          <Eye className="w-4 h-4 mr-1" />
          View
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Application Details</DialogTitle>
          <DialogDescription>
            {application.id} - {application.applicationType}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Status</span>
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
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Submitted</span>
            <span className="font-medium">{application.createdDate}</span>
          </div>
          
          {application.remarks && (
            <div className="pt-2 border-t">
              <span className="text-sm text-muted-foreground">Remarks</span>
              <p className="mt-1 text-sm">{application.remarks}</p>
            </div>
          )}

          <div className="pt-2 border-t">
            <span className="text-sm text-muted-foreground">Form Data</span>
            <div className="mt-2 space-y-1">
              {Object.entries(application.formData).map(([key, value]) => (
                <div key={key} className="flex justify-between text-sm">
                  <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {application.documents.length > 0 && (
            <div className="pt-2 border-t">
              <span className="text-sm text-muted-foreground">Documents</span>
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
        </div>
      </DialogContent>
    </Dialog>
  );
}

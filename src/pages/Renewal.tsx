import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useApplications } from '@/context/ApplicationContext';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Upload, CheckCircle, FileText } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function Renewal() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addApplication } = useApplications();
  
  const [formData, setFormData] = useState({
    membershipNumber: user?.registrationNumber || '',
    memberName: user?.name || '',
    renewalYear: new Date().getFullYear().toString(),
  });
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState('');

  const currentYear = new Date().getFullYear();
  const years = [currentYear, currentYear + 1];

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileNames = Array.from(files).map(f => f.name);
      setUploadedFiles(prev => [...prev, ...fileNames]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    const newId = addApplication({
      userId: user!.id,
      applicationType: 'renewal',
      formData,
      documents: uploadedFiles.map((name, i) => ({
        id: `doc-${i}`,
        fileName: name,
        fileType: 'application/pdf',
        uploadDate: new Date().toISOString().split('T')[0],
      })),
    });

    setApplicationId(newId);
    setIsSubmitted(true);
    setIsSubmitting(false);
    
    toast({
      title: 'Renewal Submitted',
      description: `Your renewal application ${newId} has been submitted successfully.`,
    });
  };

  if (isSubmitted) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12 max-w-lg">
          <Card className="text-center animate-fade-in">
            <CardContent className="pt-8 pb-8">
              <div className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-success" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Renewal Submitted!</h2>
              <p className="text-muted-foreground mb-4">
                Your membership renewal has been submitted successfully.
              </p>
              <div className="bg-muted rounded-lg p-4 mb-6">
                <p className="text-sm text-muted-foreground">Application ID</p>
                <p className="text-2xl font-bold text-primary">{applicationId}</p>
              </div>
              <div className="flex gap-4">
                <Button variant="outline" onClick={() => navigate('/dashboard')} className="flex-1">
                  Back to Dashboard
                </Button>
                <Button onClick={() => navigate('/status')} className="flex-1">
                  View Status
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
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
          <h1 className="text-3xl font-bold text-foreground">Membership Renewal</h1>
          <p className="text-muted-foreground mt-1">
            Renew your welfare board membership for continued benefits
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
          {/* Renewal Form */}
          <Card>
            <CardHeader>
              <CardTitle>Renewal Information</CardTitle>
              <CardDescription>Confirm your details and select renewal year</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="membershipNumber">Membership Number *</Label>
                <Input
                  id="membershipNumber"
                  value={formData.membershipNumber}
                  onChange={(e) => handleInputChange('membershipNumber', e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="memberName">Member Name *</Label>
                <Input
                  id="memberName"
                  value={formData.memberName}
                  onChange={(e) => handleInputChange('memberName', e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="renewalYear">Renewal Year *</Label>
                <Select
                  value={formData.renewalYear}
                  onValueChange={(value) => handleInputChange('renewalYear', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    {years.map((year) => (
                      <SelectItem key={year} value={year.toString()}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Document Upload */}
          <Card>
            <CardHeader>
              <CardTitle>Upload Documents</CardTitle>
              <CardDescription>Upload signed renewal form</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                <p className="text-sm text-muted-foreground mb-4">
                  Drag and drop files here, or click to browse
                </p>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <Button type="button" variant="outline" asChild>
                  <label htmlFor="file-upload" className="cursor-pointer">
                    Choose Files
                  </label>
                </Button>
              </div>
              
              {uploadedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-muted rounded">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{file}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/dashboard')}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Renewal'}
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}

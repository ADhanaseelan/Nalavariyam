import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useApplications } from '@/context/ApplicationContext';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { claimCategories, claimFormFields } from '@/data/claimCategories';
import { ClaimType } from '@/types';
import { ArrowLeft, Upload, CheckCircle, FileText } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function ClaimForm() {
  const { claimType } = useParams<{ claimType: ClaimType }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addApplication } = useApplications();
  
  const [formData, setFormData] = useState<Record<string, string>>({
    memberName: user?.name || '',
    registrationNumber: user?.registrationNumber || '',
    aadhaarNumber: user?.aadhaarNumber || '',
    address: user?.address || '',
  });
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState('');

  const category = claimCategories.find(c => c.id === claimType);
  const specificFields = claimType ? claimFormFields[claimType] || [] : [];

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

    // Simulate submission delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newId = addApplication({
      userId: user!.id,
      applicationType: 'claim',
      claimType: claimType as ClaimType,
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
      title: 'Application Submitted',
      description: `Your claim application ${newId} has been submitted successfully.`,
    });
  };

  if (!category) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8 text-center">
          <p>Invalid claim type selected.</p>
          <Button onClick={() => navigate('/claim/select')} className="mt-4">
            Go Back
          </Button>
        </div>
      </Layout>
    );
  }

  if (isSubmitted) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12 max-w-lg">
          <Card className="text-center animate-fade-in">
            <CardContent className="pt-8 pb-8">
              <div className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-success" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Application Submitted!</h2>
              <p className="text-muted-foreground mb-4">
                Your claim application has been submitted successfully.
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
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <Button
            variant="ghost"
            onClick={() => navigate('/claim/select')}
            className="mb-4 -ml-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Categories
          </Button>
          <h1 className="text-3xl font-bold text-foreground">{category.title}</h1>
          <p className="text-muted-foreground mt-1">{category.description}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
          {/* Common Fields */}
          <Card>
            <CardHeader>
              <CardTitle>Member Information</CardTitle>
              <CardDescription>Your registered details with the welfare board</CardDescription>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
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
                <Label htmlFor="registrationNumber">Registration Number *</Label>
                <Input
                  id="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={(e) => handleInputChange('registrationNumber', e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="aadhaarNumber">Aadhaar Number *</Label>
                <Input
                  id="aadhaarNumber"
                  value={formData.aadhaarNumber}
                  onChange={(e) => handleInputChange('aadhaarNumber', e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="address">Address *</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  required
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          {/* Claim Specific Fields */}
          <Card>
            <CardHeader>
              <CardTitle>{category.title} Details</CardTitle>
              <CardDescription>Provide specific information for your claim</CardDescription>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              {specificFields.map((field) => (
                <div key={field.name} className={`space-y-2 ${field.type === 'textarea' ? 'sm:col-span-2' : ''}`}>
                  <Label htmlFor={field.name}>
                    {field.label} {field.required && '*'}
                  </Label>
                  {field.type === 'textarea' ? (
                    <Textarea
                      id={field.name}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      required={field.required}
                      rows={3}
                    />
                  ) : (
                    <Input
                      id={field.name}
                      type={field.type}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      required={field.required}
                    />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Document Upload */}
          <Card>
            <CardHeader>
              <CardTitle>Upload Documents</CardTitle>
              <CardDescription>Upload signed claim form and supporting documents</CardDescription>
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
              onClick={() => navigate('/claim/select')}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}

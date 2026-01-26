import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { claimCategories } from '@/data/claimCategories';
import { ArrowLeft, Heart, Baby, Stethoscope, AlertTriangle, Car, GraduationCap, FileText } from 'lucide-react';
import { ClaimType } from '@/types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  Baby,
  Stethoscope,
  AlertTriangle,
  Car,
  GraduationCap,
  FileText,
};

export default function ClaimSelect() {
  const navigate = useNavigate();

  const handleSelectClaim = (claimType: ClaimType) => {
    navigate(`/claim/form/${claimType}`);
  };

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
          <h1 className="text-3xl font-bold text-foreground">Select Claim Type</h1>
          <p className="text-muted-foreground mt-1">
            Choose the type of welfare benefit you want to claim
          </p>
        </div>

        {/* Claim Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {claimCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || FileText;
            return (
              <Card
                key={category.id}
                className="claim-category-card animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => handleSelectClaim(category.id)}
              >
                <div className={`w-14 h-14 rounded-xl bg-muted flex items-center justify-center mb-4`}>
                  <Icon className={`w-7 h-7 ${category.color}`} />
                </div>
                <h3 className="font-semibold text-center">{category.title}</h3>
                <p className="text-sm text-muted-foreground text-center mt-2 line-clamp-2">
                  {category.description}
                </p>
              </Card>
            );
          })}
        </div>

        {/* Help Section */}
        <Card className="mt-8 bg-primary/5 border-primary/20 animate-fade-in">
          <CardContent className="p-6">
            <h3 className="font-semibold text-primary mb-2">Need Help?</h3>
            <p className="text-sm text-muted-foreground">
              If you're unsure which claim category applies to your situation, please contact 
              the welfare board office or call our helpline at <span className="font-medium">1800-XXX-XXXX</span>.
            </p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

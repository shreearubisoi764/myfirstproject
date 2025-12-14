import { DiagnosisForm } from '@/components/diagnose/diagnosis-form';
import { GlassCard, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/glass-card';
import { Stethoscope } from 'lucide-react';

export default function DiagnosePage() {
  return (
    <div className="max-w-2xl mx-auto">
      <GlassCard>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Stethoscope className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="text-2xl">AI Crop Disease Diagnosis</CardTitle>
              <CardDescription>Upload a photo of the affected crop to get a diagnosis and treatment suggestions.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
            <DiagnosisForm />
        </CardContent>
      </GlassCard>
    </div>
  );
}

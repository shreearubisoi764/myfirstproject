
'use client';
import { DiagnosisForm } from '@/components/diagnose/diagnosis-form';
import { GlassCard, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/glass-card';
import { useLanguage } from '@/context/language-provider';
import { Stethoscope } from 'lucide-react';

export default function DiagnosePage() {
  const { t } = useLanguage();
  return (
    <div className="max-w-2xl mx-auto">
      <GlassCard>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Stethoscope className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="text-2xl">{t.diagnose.title}</CardTitle>
              <CardDescription>{t.diagnose.description}</CardDescription>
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

    
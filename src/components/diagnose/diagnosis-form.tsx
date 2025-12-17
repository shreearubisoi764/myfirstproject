
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { DiagnoseCropDiseaseOutput, diagnoseCropDisease } from '@/ai/flows/ai-diagnose-crop-disease';
import { Loader2, Leaf, ShieldCheck, TestTube2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/context/language-provider';

export function DiagnosisForm() {
  const { t } = useLanguage();
  const formSchema = z.object({
    image: z.any()
      .refine(files => files?.length === 1, t.diagnose.imageRequired)
      .refine(files => files?.[0]?.type.startsWith('image/'), t.diagnose.onlyImages),
  });
  type FormValues = z.infer<typeof formSchema>;

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DiagnoseCropDiseaseOutput | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    setResult(null);

    const file = data.image[0];
    const reader = new FileReader();

    reader.onloadend = async () => {
      const dataUri = reader.result as string;
      try {
        const diagnosisResult = await diagnoseCropDisease({ photoDataUri: dataUri });
        setResult(diagnosisResult);
      } catch (error) {
        console.error('Diagnosis failed:', error);
        toast({
          variant: 'destructive',
          title: t.diagnose.diagnosisFailed,
          description: t.diagnose.couldNotAnalyze,
        });
      } finally {
        setIsLoading(false);
      }
    };

    reader.onerror = () => {
        console.error('File reading failed');
        toast({
          variant: 'destructive',
          title: t.diagnose.fileError,
          description: t.diagnose.couldNotRead,
        });
        setIsLoading(false);
    }
    
    reader.readAsDataURL(file);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      form.setValue('image', event.target.files);
      form.clearErrors('image');
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
            <Input
              id="image"
              type="file"
              accept="image/*"
              className="file:text-primary file:font-semibold bg-white/30"
              onChange={handleFileChange}
              disabled={isLoading}
            />
            {form.formState.errors.image && <p className="text-sm font-medium text-destructive">{form.formState.errors.image.message as string}</p>}
        </div>
        {preview && !result && (
        <div className="w-full h-64 relative rounded-lg overflow-hidden bg-white/10">
            <img src={preview} alt="Crop preview" className="object-contain w-full h-full" />
        </div>
        )}
        <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t.diagnose.analyzing}</> : t.diagnose.diagnoseCrop}
        </Button>
      </form>

      {result && (
        <div className="space-y-4">
            <Alert className="border-primary/50 bg-primary/10">
                <Leaf className="h-4 w-4 text-primary" />
                <AlertTitle className="text-primary font-bold">{result.disease}</AlertTitle>
                <AlertDescription className="space-y-2">
                    <div className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4" />
                        <span>{t.diagnose.confidence}</span>
                        <div className="flex-1">
                            <Progress value={result.confidence * 100} className="h-2"/>
                        </div>
                        <span className="font-mono text-sm">{(result.confidence * 100).toFixed(0)}%</span>
                    </div>
                </AlertDescription>
            </Alert>
            <Alert className="bg-white/20">
                <TestTube2 className="h-4 w-4" />
                <AlertTitle className="font-semibold">{t.diagnose.treatmentSuggestion}</AlertTitle>
                <AlertDescription>
                    {result.treatment}
                </AlertDescription>
            </Alert>
        </div>
      )}
    </div>
  );
}

    
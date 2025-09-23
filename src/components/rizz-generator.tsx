"use client";

import { useState, useRef, ChangeEvent } from 'react';
import Image from 'next/image';
import { Upload, Copy, Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { generateRizz } from '@/app/actions';

export default function RizzGenerator() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [responses, setResponses] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setResponses([]);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleGenerateClick = async () => {
    if (!imagePreview) {
      toast({
        variant: 'destructive',
        title: 'No Image Selected',
        description: 'Please upload a screenshot first.',
      });
      return;
    }

    setIsLoading(true);
    setResponses([]);

    const result = await generateRizz(imagePreview);

    if (result.success) {
      setResponses(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: result.error,
      });
    }

    setIsLoading(false);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to Clipboard!',
      description: 'Your rizz line is ready to be deployed.',
    });
  };

  return (
    <main className="container mx-auto flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-md space-y-8">
        <header className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary flex items-center justify-center gap-2">
            RizzMaster AI <Sparkles className="h-8 w-8" />
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Upload a screenshot, get 3 flirty lines!
          </p>
        </header>

        <Card className="w-full shadow-2xl shadow-primary/10">
          <CardContent className="p-6">
            <div
              className="mt-1 flex justify-center rounded-lg border-2 border-dashed border-border px-6 pb-6 pt-5 hover:border-primary transition-colors cursor-pointer"
              onClick={handleUploadClick}
            >
              {imagePreview ? (
                <div className="relative w-[300px] h-[200px] rounded-lg overflow-hidden">
                    <Image
                    src={imagePreview}
                    alt="Screenshot preview"
                    layout="fill"
                    objectFit="contain"
                    />
                </div>
              ) : (
                <div className="space-y-1 text-center py-8">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-primary">Upload a screenshot</span> to get started
                  </p>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 p-6 pt-0">
             <Button onClick={handleUploadClick} variant="outline" className="w-full">
              {imagePreview ? 'Change Screenshot' : 'Pick Screenshot'}
            </Button>
            <Button
              onClick={handleGenerateClick}
              disabled={!imagePreview || isLoading}
              className="w-full font-bold text-lg py-6"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate Rizz
                </>
              )}
            </Button>
          </CardFooter>
        </Card>

        {responses.length > 0 && (
          <div className="space-y-4 animate-in fade-in-50 duration-500">
             <h2 className="text-center text-xl font-semibold text-primary">Your Rizz Lines</h2>
            {responses.map((res, index) => (
              <Card key={index} className="w-full overflow-hidden">
                <div className="flex items-center justify-between p-4">
                  <p className="flex-1 text-card-foreground">{res}</p>
                  <Button variant="ghost" size="icon" onClick={() => handleCopy(res)}>
                    <Copy className="h-5 w-5 text-accent" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
'use client';

import { useState } from 'react';
import {
  summarizeMarketResearch,
  type SummarizeMarketResearchOutput,
} from '@/ai/flows/summarize-market-research';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { PageHeader } from '@/components/page-header';
import { Loader2, Sparkles, FileText } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function MarketResearchPage() {
  const { toast } = useToast();
  const [content, setContent] = useState('');
  const [summaryResult, setSummaryResult] =
    useState<SummarizeMarketResearchOutput | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  const handleSummarize = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content) {
      toast({
        variant: 'destructive',
        title: 'Input Required',
        description: 'Please paste some content or URLs to summarize.',
      });
      return;
    }
    setIsSummarizing(true);
    setSummaryResult(null);
    try {
      const result = await summarizeMarketResearch({ content });
      setSummaryResult(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Summarizing',
        description:
          'There was a problem creating the summary. Please try again.',
      });
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div className="container mx-auto max-w-4xl space-y-8">
      <PageHeader
        title="Market Research Summarizer"
        description="Paste URLs or text to extract key market trends and competitive insights."
      />

      <Card>
        <form onSubmit={handleSummarize}>
          <CardHeader>
            <CardTitle>Content to Summarize</CardTitle>
            <CardDescription>
              Paste articles, competitor websites, or research notes below.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full gap-2">
              <Label htmlFor="content-input" className="sr-only">
                Content
              </Label>
              <Textarea
                id="content-input"
                placeholder="Paste your content here..."
                rows={10}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                disabled={isSummarizing}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isSummarizing}>
              {isSummarizing ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Sparkles />
              )}
              Summarize
            </Button>
          </CardFooter>
        </form>
      </Card>

      {isSummarizing && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText />
              Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </CardContent>
        </Card>
      )}

      {summaryResult && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText />
              Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none dark:prose-invert">
            {summaryResult.summary.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

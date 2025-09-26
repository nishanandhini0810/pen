'use client';

import { useState } from 'react';
import {
  generateBusinessIdeas,
  type GenerateBusinessIdeasOutput,
} from '@/ai/flows/brainstorming-assistant-ideas';
import {
  refineBusinessIdea,
  type RefineBusinessIdeaOutput,
} from '@/ai/flows/refine-business-idea';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { PageHeader } from '@/components/page-header';
import { Lightbulb, Loader2, Sparkles } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function BrainstormPage() {
  const { toast } = useToast();
  const [interests, setInterests] = useState('');
  const [marketTrends, setMarketTrends] = useState('');
  const [ideaToRefine, setIdeaToRefine] = useState('');

  const [ideasResult, setIdeasResult] = useState<GenerateBusinessIdeasOutput | null>(null);
  const [refinedIdeaResult, setRefinedIdeaResult] = useState<RefineBusinessIdeaOutput | null>(null);

  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);

  const handleGenerateIdeas = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!interests && !marketTrends) {
      toast({
        variant: 'destructive',
        title: 'Input Required',
        description: 'Please enter at least one interest or market trend.',
      });
      return;
    }
    setIsGenerating(true);
    setIdeasResult(null);
    try {
      const result = await generateBusinessIdeas({ interests, marketTrends });
      setIdeasResult(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Ideas',
        description:
          'There was a problem generating business ideas. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefineIdea = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaToRefine) {
      toast({
        variant: 'destructive',
        title: 'Input Required',
        description: 'Please enter a business idea to refine.',
      });
      return;
    }
    setIsRefining(true);
    setRefinedIdeaResult(null);
    try {
      const result = await refineBusinessIdea({ businessIdea: ideaToRefine });
      setRefinedIdeaResult(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Refining Idea',
        description: 'There was a problem refining the idea. Please try again.',
      });
    } finally {
      setIsRefining(false);
    }
  };

  return (
    <div className="container mx-auto max-w-4xl space-y-8">
      <PageHeader
        title="Brainstorming Assistant"
        description="Generate and refine business ideas based on your interests and market trends."
      />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-6 w-6" />
            Generate New Business Ideas
          </CardTitle>
          <CardDescription>
            Enter your interests and any market trends to get a list of
            potential business ideas.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleGenerateIdeas}>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="interests">Your Interests</Label>
              <Input
                id="interests"
                placeholder="e.g., technology, sustainability, travel"
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                disabled={isGenerating}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="market-trends">Market Trends</Label>
              <Input
                id="market-trends"
                placeholder="e.g., AI, remote work, e-commerce"
                value={marketTrends}
                onChange={(e) => setMarketTrends(e.target.value)}
                disabled={isGenerating}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isGenerating}>
              {isGenerating ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Sparkles />
              )}
              Generate Ideas
            </Button>
          </CardFooter>
        </form>
      </Card>

      {isGenerating && (
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-full" />
          </CardContent>
        </Card>
      )}

      {ideasResult && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Ideas</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-2 pl-5">
              {ideasResult.ideas.map((idea, index) => (
                <li key={index}>{idea}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-6 w-6" />
            Refine Your Business Idea
          </CardTitle>
          <CardDescription>
            Provide a business idea to get a creative name, a catchy tagline,
            and a potential target market.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleRefineIdea}>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="business-idea">Business Idea</Label>
              <Textarea
                id="business-idea"
                placeholder="e.g., A subscription box for eco-friendly dog toys."
                value={ideaToRefine}
                onChange={(e) => setIdeaToRefine(e.target.value)}
                disabled={isRefining}
                rows={3}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isRefining}>
              {isRefining ? <Loader2 className="animate-spin" /> : <Sparkles />}
              Refine Idea
            </Button>
          </CardFooter>
        </form>
      </Card>

      {isRefining && (
         <div className="grid gap-4 md:grid-cols-3">
          <Card><CardHeader><Skeleton className="h-5 w-1/2" /></CardHeader><CardContent><Skeleton className="h-4 w-full" /></CardContent></Card>
          <Card><CardHeader><Skeleton className="h-5 w-1/2" /></CardHeader><CardContent><Skeleton className="h-4 w-full" /></CardContent></Card>
          <Card><CardHeader><Skeleton className="h-5 w-2/3" /></CardHeader><CardContent><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5 mt-2" /></CardContent></Card>
         </div>
      )}

      {refinedIdeaResult && (
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Generated Name</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{refinedIdeaResult.generatedName}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Generated Tagline</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{refinedIdeaResult.generatedTagline}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Target Market</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{refinedIdeaResult.potentialTargetMarket}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

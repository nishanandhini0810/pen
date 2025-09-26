import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { PageHeader } from '@/components/page-header';

const planSections = [
  {
    value: 'item-1',
    title: '1. Marketing Goals (SMART)',
    prompt:
      'Define what you want to achieve with your marketing. Goals should be Specific, Measurable, Achievable, Relevant, and Time-bound (e.g., "Achieve 1,000 email subscribers in the first 3 months").',
  },
  {
    value: 'item-2',
    title: '2. Target Audience',
    prompt:
      'Describe your ideal customer in detail. What are their demographics, interests, pain points, and online behaviors? Create a "customer persona".',
  },
  {
    value: 'item-3',
    title: '3. Key Marketing Channels',
    prompt:
      'Where will you reach your target audience? List the primary channels you will focus on (e.g., Social Media (specify platforms), SEO, Content Marketing/Blog, Email Marketing, Paid Ads).',
  },
  {
    value: 'item-4',
    title: '4. Content Strategy',
    prompt:
      'What kind of content will you create for each channel? Think about blog posts, social media updates, videos, newsletters, etc. How will this content provide value and attract your audience?',
  },
  {
    value: 'item-5',
    title: '5. Marketing Budget',
    prompt:
      'Allocate a budget for your marketing activities. How much will you spend on tools, advertising, or content creation? Start small and track your return on investment.',
  },
  {
    value: 'item-6',
    title: '6. Key Performance Indicators (KPIs)',
    prompt:
      'How will you measure success? For each marketing goal, define the key metrics you will track (e.g., Website Traffic, Conversion Rate, Cost Per Acquisition, Customer Lifetime Value).',
  },
];

export default function MarketingPlanPage() {
  return (
    <div className="container mx-auto max-w-4xl space-y-8">
      <PageHeader
        title="Marketing Plan Template"
        description="Use this simple framework to outline a high-level marketing plan for your business."
      />
      <Card>
        <CardContent className="p-0">
          <Accordion type="single" collapsible className="w-full">
            {planSections.map((section) => (
              <AccordionItem value={section.value} key={section.value}>
                <AccordionTrigger className="px-6 py-4 text-lg font-headline hover:no-underline">
                  {section.title}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      {section.prompt}
                    </p>
                    <div className="grid w-full gap-2">
                      <Label htmlFor={`section-${section.value}`} className="sr-only">
                        {section.title}
                      </Label>
                      <Textarea
                        id={`section-${section.value}`}
                        placeholder={`Outline your ${section.title.substring(3).toLowerCase()} here...`}
                        rows={8}
                        className="bg-background"
                      />
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}

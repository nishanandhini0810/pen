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
    title: '1. Executive Summary',
    prompt:
      'Briefly describe your business, its mission, the problem it solves, your target market, and financial highlights. This is the first impression of your business plan.',
  },
  {
    value: 'item-2',
    title: '2. Company Description',
    prompt:
      'Provide detailed information about your company. What is your business structure (e.g., sole proprietorship, LLC)? What is your vision and what are your long-term goals?',
  },
  {
    value: 'item-3',
    title: '3. Market Analysis',
    prompt:
      'Describe your industry and market. Who are your target customers? What is the market size and its growth potential? Who are your main competitors and what are their strengths and weaknesses?',
  },
  {
    value: 'item-4',
    title: '4. Organization and Management',
    prompt:
      'Outline your business\'s organizational structure. Who is on your team? What are their roles, responsibilities, and past experiences?',
  },
  {
    value: 'item-5',
    title: '5. Service or Product Line',
    prompt:
      'What do you sell? Describe your products or services in detail. What is the lifecycle of your product? Do you have any intellectual property, like patents or copyrights?',
  },
  {
    value: 'item-6',
    title: '6. Marketing and Sales Strategy',
    prompt:
      'How will you reach your target market? Describe your strategy for pricing, promotion, and distribution. How will you convert leads into customers?',
  },
  {
    value: 'item-7',
    title: '7. Financial Projections',
    prompt:
      'Provide your financial forecasts for the next five years. Include income statements, balance sheets, and cash flow statements. If you are seeking funding, specify how much you need and how it will be used.',
  },
];

export default function BusinessPlanPage() {
  return (
    <div className="container mx-auto max-w-4xl space-y-8">
      <PageHeader
        title="Business Plan Builder"
        description="Follow this step-by-step template to create a comprehensive business plan for your venture."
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
                        placeholder={`Type your ${section.title.substring(3).toLowerCase()} here...`}
                        rows={12}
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

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { PageHeader } from '@/components/page-header';

const checklistItems = [
  'Define Brand Mission & Vision',
  'Identify Target Audience & Personas',
  'Research Competitor Branding',
  'Develop a Unique Value Proposition',
  'Establish Brand Voice & Tone',
  'Design a Memorable Logo',
  'Choose a Consistent Color Palette',
  'Select Typography (Fonts)',
  'Create a Brand Style Guide',
  'Secure Social Media Handles',
  'Register a Domain Name',
  'Apply Branding Across All Touchpoints',
];

export default function BrandingPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-8">
      <PageHeader
        title="Branding Checklist"
        description="A step-by-step guide to building a strong and memorable brand identity from the ground up."
      />

      <Card>
        <CardHeader>
          <CardTitle>Core Branding Elements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {checklistItems.map((item, index) => (
              <div
                key={item}
                className="flex items-center space-x-3 rounded-md border p-4"
              >
                <Checkbox id={`item-${index}`} />
                <Label
                  htmlFor={`item-${index}`}
                  className="text-base font-normal"
                >
                  {item}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

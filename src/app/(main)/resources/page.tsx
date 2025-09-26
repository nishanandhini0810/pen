import Link from 'next/link';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui';
import { PageHeader } from '@/components/page-header';
import type { Tool } from '@/lib/types';
import {
  Megaphone,
  Cog,
  Landmark,
  Paintbrush,
  Code,
  LucideIcon,
} from 'lucide-react';

const tools: Tool[] = [
  {
    name: 'Mailchimp',
    description: 'All-in-one marketing platform for small businesses.',
    category: 'Marketing',
    url: '#',
    icon: Megaphone,
  },
  {
    name: 'Notion',
    description: 'The connected workspace where better, faster work happens.',
    category: 'Operations',
    url: '#',
    icon: Cog,
  },
  {
    name: 'Wave',
    description: 'Free invoicing & accounting software for small businesses.',
    category: 'Finance',
    url: '#',
    icon: Landmark,
  },
  {
    name: 'Canva',
    description: 'Design anything. Publish anywhere.',
    category: 'Design',
    url: '#',
    icon: Paintbrush,
  },
  {
    name: 'Google Analytics',
    description: 'Measure your advertising ROI and track your sites.',
    category: 'Marketing',
    url: '#',
    icon: Megaphone,
  },
  {
    name: 'Bubble',
    description: 'The best way to build web apps without code.',
    category: 'Development',
    url: '#',
    icon: Code,
  },
  {
    name: 'Figma',
    description: 'The collaborative interface design tool.',
    category: 'Design',
    url: '#',
    icon: Paintbrush,
  },
  {
    name: 'Zapier',
    description: 'Easy automation for busy people.',
    category: 'Operations',
    url: '#',
    icon: Cog,
  },
];

const categoryColors: Record<Tool['category'], string> = {
  Marketing: 'bg-blue-100 text-blue-800 border-blue-200',
  Operations: 'bg-green-100 text-green-800 border-green-200',
  Finance: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  Design: 'bg-purple-100 text-purple-800 border-purple-200',
  Development: 'bg-pink-100 text-pink-800 border-pink-200',
};

export default function ResourcesPage() {
  return (
    <div className="container mx-auto max-w-6xl space-y-8">
      <PageHeader
        title="Tool & Resource Directory"
        description="A curated list of free and low-cost tools to help you build and grow your business."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tools.map((tool) => (
          <Card
            key={tool.name}
            className="flex flex-col transition-all hover:shadow-md"
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <tool.icon className="h-8 w-8 text-muted-foreground" />
                <Badge
                  variant="outline"
                  className={categoryColors[tool.category]}
                >
                  {tool.category}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardTitle className="text-lg font-headline">{tool.name}</CardTitle>
              <CardDescription className="mt-2 text-sm">
                {tool.description}
              </CardDescription>
            </CardContent>
            <CardContent>
              <Link
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-primary hover:underline"
              >
                Visit Site &rarr;
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

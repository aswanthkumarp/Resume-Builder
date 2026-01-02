import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TemplateCard({ id, title, description, isSelected, onSelect }) {
  return (
    <Card
      className={cn(
        'cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 border-2',
        isSelected
          ? 'border-primary bg-accent/10'
          : 'border-transparent hover:border-primary/50'
      )}
      onClick={() => onSelect(id)}
    >
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          {title}
          {isSelected && <Check className="h-5 w-5 text-primary" />}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="h-48 flex items-center justify-center bg-muted/20 rounded-md m-4 border-dashed border-2">
        <div className="text-muted-foreground text-sm font-medium">
          Preview Image Placeholder
        </div>
      </CardContent>
    </Card>
  );
}

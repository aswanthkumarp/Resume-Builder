import { useFieldArray } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2 } from 'lucide-react';

export const Experience = ({ form }) => {
  const { register, control } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'experience',
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Work Experience</CardTitle>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            append({ company: '', role: '', duration: '', description: '' })
          }
        >
          <Plus className="h-4 w-4 mr-2" /> Add
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="border p-4 rounded-md space-y-4 relative"
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 text-destructive"
              onClick={() => remove(index)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Company</Label>
                <Input
                  {...register(`experience.${index}.company`)}
                  placeholder="Acme Inc"
                />
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Input
                  {...register(`experience.${index}.role`)}
                  placeholder="Senior Developer"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Duration</Label>
              <Input
                {...register(`experience.${index}.duration`)}
                placeholder="Jan 2020 - Present"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                {...register(`experience.${index}.description`)}
                placeholder="Describe your responsibilities and achievements..."
              />
            </div>
          </div>
        ))}
        {fields.length === 0 && (
          <p className="text-muted-foreground text-sm italic">
            No working experience added yet.
          </p>
        )}
      </CardContent>
    </Card>
  );
};

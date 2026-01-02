import { useFieldArray } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2 } from 'lucide-react';

export const Education = ({ form }) => {
  const { register, control } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'education',
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Education</CardTitle>
        <Button
          size="sm"
          variant="outline"
          onClick={() => append({ school: '', degree: '', year: '' })}
        >
          <Plus className="h-4 w-4 mr-2" /> Add
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 border p-4 rounded-md relative items-end"
          >
            <div className="space-y-2 md:col-span-1">
              <Label>School/University</Label>
              <Input
                {...register(`education.${index}.school`)}
                placeholder="University of X"
              />
            </div>
            <div className="space-y-2 md:col-span-1">
              <Label>Degree</Label>
              <Input
                {...register(`education.${index}.degree`)}
                placeholder="Bachelor's in CS"
              />
            </div>
            <div className="space-y-2 md:col-span-1">
              <Label>Year (Graduation)</Label>
              <div className="flex gap-2">
                <Input
                  {...register(`education.${index}.year`)}
                  placeholder="2024"
                />
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => remove(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
        {fields.length === 0 && (
          <p className="text-muted-foreground text-sm italic">
            No education added yet.
          </p>
        )}
      </CardContent>
    </Card>
  );
};

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { X, Plus, GripVertical } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const SortableSkillChip = ({ skill, onRemove }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: skill });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-3 py-2 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-700"
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing"
      >
        <GripVertical className="h-4 w-4" />
      </div>
      <span>{skill}</span>
      <button
        onClick={() => onRemove(skill)}
        className="hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-0.5"
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  );
};

export const Skills = ({ form }) => {
  const { watch, setValue } = form;
  const skillsString = watch('skills') || '';
  const [newSkill, setNewSkill] = useState('');

  const skillsArray = skillsString
    ? skillsString
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = skillsArray.indexOf(active.id);
      const newIndex = skillsArray.indexOf(over.id);
      const newArray = arrayMove(skillsArray, oldIndex, newIndex);
      setValue('skills', newArray.join(', '));
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !skillsArray.includes(newSkill.trim())) {
      const updated = [...skillsArray, newSkill.trim()];
      setValue('skills', updated.join(', '));
      setNewSkill('');
    }
  };

  const removeSkill = (skill) => {
    const updated = skillsArray.filter((s) => s !== skill);
    setValue('skills', updated.join(', '));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Skills</CardTitle>
        <CardDescription>
          Add your skills and drag to reorder them
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={(e) =>
              e.key === 'Enter' && (e.preventDefault(), addSkill())
            }
            placeholder="e.g., React, Node.js, Python"
          />
          <Button type="button" onClick={addSkill} size="icon">
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={skillsArray}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-wrap gap-2">
              {skillsArray.map((skill) => (
                <SortableSkillChip
                  key={skill}
                  skill={skill}
                  onRemove={removeSkill}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        {skillsArray.length === 0 && (
          <p className="text-sm text-muted-foreground italic">
            No skills added yet. Start typing above!
          </p>
        )}
      </CardContent>
    </Card>
  );
};

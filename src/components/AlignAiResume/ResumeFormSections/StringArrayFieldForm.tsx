"use client";

import type { ReactNode } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import type { GenerateResumeFormValues } from "@/lib/zod-schemas";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlusCircle, Trash2 } from "lucide-react";

interface StringArrayFieldFormProps {
  form: UseFormReturn<GenerateResumeFormValues>;
  name: "skills" | "hobbies";
  singularItemName: string;
  defaultItemValue: string;
  renderItem: (index: number) => ReactNode;
}

// React Hook Form's useFieldArray supports object arrays, not flat strings.
export function StringArrayFieldForm({
  form, name, singularItemName, defaultItemValue, renderItem,
}: StringArrayFieldFormProps) {
  const values = useWatch({ control: form.control, name }) ?? [];
  const update = (next: string[]) =>
    form.setValue(name, next, { shouldDirty: true, shouldValidate: true });

  return (
    <div className="space-y-4">
      {values.map((_, index) => (
        <Card key={index} className="relative pt-8 shadow-sm">
          <Button type="button" variant="ghost" size="icon"
            className="absolute top-2 right-2 h-8 w-8 text-destructive hover:text-destructive"
            onClick={() => update((form.getValues(name) ?? []).filter((_, i) => i !== index))}>
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Remove {singularItemName}</span>
          </Button>
          <CardContent>{renderItem(index)}</CardContent>
        </Card>
      ))}
      <Button type="button" variant="outline" className="w-full"
        onClick={() => update([...(form.getValues(name) ?? []), defaultItemValue])}>
        <PlusCircle className="mr-2 h-4 w-4" /> Add {singularItemName}
      </Button>
    </div>
  );
}

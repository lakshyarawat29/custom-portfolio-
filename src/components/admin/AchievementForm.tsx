import { Input, Textarea, Label } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { Achievement } from "@prisma/client";

export function AchievementForm({
  action,
  achievement,
}: {
  action: (formData: FormData) => Promise<void>;
  achievement?: Achievement;
}) {
  return (
    <form action={action} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" defaultValue={achievement?.title} required />
        </div>
        <div>
          <Label htmlFor="year">Year</Label>
          <Input
            id="year"
            name="year"
            type="number"
            min={1900}
            max={2100}
            defaultValue={achievement?.year ?? new Date().getFullYear()}
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={achievement?.description}
          required
          rows={4}
        />
      </div>

      <div>
        <Label htmlFor="imageUrl">Image URL</Label>
        <Input
          id="imageUrl"
          name="imageUrl"
          type="url"
          defaultValue={achievement?.imageUrl ?? ""}
          placeholder="https://"
        />
      </div>

      <div className="pt-2">
        <Button type="submit">{achievement ? "Save changes" : "Create achievement"}</Button>
      </div>
    </form>
  );
}

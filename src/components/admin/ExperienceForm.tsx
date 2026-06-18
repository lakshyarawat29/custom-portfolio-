import { Input, Textarea, Label } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { Experience } from "@prisma/client";

function toDateInput(d: Date | null | undefined): string {
  if (!d) return "";
  const date = new Date(d);
  return date.toISOString().slice(0, 10);
}

export function ExperienceForm({
  action,
  experience,
}: {
  action: (formData: FormData) => Promise<void>;
  experience?: Experience;
}) {
  return (
    <form action={action} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" defaultValue={experience?.company} required />
        </div>
        <div>
          <Label htmlFor="role">Role</Label>
          <Input id="role" name="role" defaultValue={experience?.role} required />
        </div>
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={experience?.description}
          required
          rows={4}
        />
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        <div>
          <Label htmlFor="startDate">Start date</Label>
          <Input
            id="startDate"
            name="startDate"
            type="date"
            defaultValue={toDateInput(experience?.startDate)}
            required
          />
        </div>
        <div>
          <Label htmlFor="endDate">End date (blank = present)</Label>
          <Input
            id="endDate"
            name="endDate"
            type="date"
            defaultValue={toDateInput(experience?.endDate)}
          />
        </div>
        <div>
          <Label htmlFor="logoUrl">Logo URL</Label>
          <Input
            id="logoUrl"
            name="logoUrl"
            type="url"
            defaultValue={experience?.logoUrl ?? ""}
            placeholder="https://"
          />
        </div>
      </div>

      <div className="pt-2">
        <Button type="submit">{experience ? "Save changes" : "Create experience"}</Button>
      </div>
    </form>
  );
}

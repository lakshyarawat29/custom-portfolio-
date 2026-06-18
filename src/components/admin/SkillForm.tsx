import { Input, Select, Label } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { SkillCategory, type Skill } from "@prisma/client";

export function SkillForm({
  action,
  skill,
}: {
  action: (formData: FormData) => Promise<void>;
  skill?: Skill;
}) {
  return (
    <form action={action} className="space-y-5">
      <div className="grid md:grid-cols-3 gap-5">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" defaultValue={skill?.name} required />
        </div>
        <div>
          <Label htmlFor="category">Category</Label>
          <Select
            id="category"
            name="category"
            defaultValue={skill?.category ?? SkillCategory.Frontend}
            required
          >
            {Object.values(SkillCategory).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="level">Level (0–100)</Label>
          <Input
            id="level"
            name="level"
            type="number"
            min={0}
            max={100}
            defaultValue={skill?.level ?? 50}
            required
          />
        </div>
      </div>

      <div className="pt-2">
        <Button type="submit">{skill ? "Save changes" : "Create skill"}</Button>
      </div>
    </form>
  );
}

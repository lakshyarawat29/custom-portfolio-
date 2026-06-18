import { Input, Textarea, Label } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { Project } from "@prisma/client";

export function ProjectForm({
  action,
  project,
}: {
  action: (formData: FormData) => Promise<void>;
  project?: Project;
}) {
  return (
    <form action={action} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" defaultValue={project?.title} required />
        </div>
        <div>
          <Label htmlFor="stack">Tech stack (comma-separated)</Label>
          <Input
            id="stack"
            name="stack"
            defaultValue={project?.stack.join(", ") ?? ""}
            placeholder="React, TypeScript, Postgres"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={project?.description}
          required
          rows={4}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="githubUrl">GitHub URL</Label>
          <Input
            id="githubUrl"
            name="githubUrl"
            type="url"
            defaultValue={project?.githubUrl ?? ""}
            placeholder="https://"
          />
        </div>
        <div>
          <Label htmlFor="liveUrl">Live URL</Label>
          <Input
            id="liveUrl"
            name="liveUrl"
            type="url"
            defaultValue={project?.liveUrl ?? ""}
            placeholder="https://"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="imageUrl">Image URL</Label>
          <Input
            id="imageUrl"
            name="imageUrl"
            type="url"
            defaultValue={project?.imageUrl ?? ""}
            placeholder="https://"
          />
        </div>
        <div>
          <Label htmlFor="imageFile">Or upload an image</Label>
          <Input id="imageFile" name="imageFile" type="file" accept="image/*" />
        </div>
      </div>

      <label className="inline-flex items-center gap-3 cursor-pointer text-sm">
        <input
          type="checkbox"
          name="featured"
          defaultChecked={project?.featured ?? false}
          className="w-4 h-4 rounded accent-[var(--color-purple)]"
        />
        <span>Featured on home page</span>
      </label>

      <div className="pt-2">
        <Button type="submit">{project ? "Save changes" : "Create project"}</Button>
      </div>
    </form>
  );
}

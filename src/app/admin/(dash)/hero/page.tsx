import { prisma } from "@/lib/db";
import { saveHero } from "@/actions/hero";
import { Input, Textarea, Label } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const dynamic = "force-dynamic";

export default async function HeroAdminPage() {
  const hero = await prisma.hero.findFirst();

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Hero section</h1>
        <p className="text-sm text-[var(--color-fg-muted)] mt-1">
          The first thing visitors see. Keep it short and confident.
        </p>
      </header>

      <Card>
        <form action={saveHero} className="space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" defaultValue={hero?.title ?? ""} required />
            </div>
            <div>
              <Label htmlFor="subtitle">Subtitle</Label>
              <Input
                id="subtitle"
                name="subtitle"
                defaultValue={hero?.subtitle ?? ""}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              defaultValue={hero?.description ?? ""}
              required
              rows={4}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div>
              <Label htmlFor="resumeLink">Resume link</Label>
              <Input
                id="resumeLink"
                name="resumeLink"
                type="url"
                defaultValue={hero?.resumeLink ?? ""}
                placeholder="https://"
              />
            </div>
            <div>
              <Label htmlFor="githubLink">GitHub link</Label>
              <Input
                id="githubLink"
                name="githubLink"
                type="url"
                defaultValue={hero?.githubLink ?? ""}
                placeholder="https://"
              />
            </div>
            <div>
              <Label htmlFor="linkedinLink">LinkedIn link</Label>
              <Input
                id="linkedinLink"
                name="linkedinLink"
                type="url"
                defaultValue={hero?.linkedinLink ?? ""}
                placeholder="https://"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="profileImage">Profile image URL</Label>
              <Input
                id="profileImage"
                name="profileImage"
                type="url"
                defaultValue={hero?.profileImage ?? ""}
                placeholder="https://"
              />
            </div>
            <div>
              <Label htmlFor="imageFile">Or upload a new image</Label>
              <Input id="imageFile" name="imageFile" type="file" accept="image/*" />
            </div>
          </div>

          <div className="pt-2">
            <Button type="submit">Save hero</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

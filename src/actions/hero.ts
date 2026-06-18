"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { uploadImage } from "@/actions/upload";

const heroSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().min(1),
  description: z.string().min(1),
  resumeLink: z.string().url().or(z.literal("")).optional(),
  githubLink: z.string().url().or(z.literal("")).optional(),
  linkedinLink: z.string().url().or(z.literal("")).optional(),
  profileImage: z.string().url().or(z.literal("")).optional(),
});

async function requireAuth() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

export async function saveHero(formData: FormData) {
  await requireAuth();

  const file = formData.get("imageFile");
  let profileImage = (formData.get("profileImage") as string) || "";
  if (file instanceof File && file.size > 0) {
    const fd = new FormData();
    fd.append("file", file);
    profileImage = (await uploadImage(fd)) ?? profileImage;
  }

  const parsed = heroSchema.parse({
    title: formData.get("title"),
    subtitle: formData.get("subtitle"),
    description: formData.get("description"),
    resumeLink: formData.get("resumeLink") ?? "",
    githubLink: formData.get("githubLink") ?? "",
    linkedinLink: formData.get("linkedinLink") ?? "",
    profileImage,
  });

  const data = {
    title: parsed.title,
    subtitle: parsed.subtitle,
    description: parsed.description,
    resumeLink: parsed.resumeLink || null,
    githubLink: parsed.githubLink || null,
    linkedinLink: parsed.linkedinLink || null,
    profileImage: parsed.profileImage || null,
  };

  const existing = await prisma.hero.findFirst();
  if (existing) {
    await prisma.hero.update({ where: { id: existing.id }, data });
  } else {
    await prisma.hero.create({ data });
  }

  revalidatePath("/", "layout");
  revalidatePath("/admin/hero");
}

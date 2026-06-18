"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { uploadImage } from "@/actions/upload";

const projectSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  stack: z.array(z.string()).default([]),
  githubUrl: z.string().url().or(z.literal("")).optional(),
  liveUrl: z.string().url().or(z.literal("")).optional(),
  imageUrl: z.string().url().or(z.literal("")).optional(),
  featured: z.boolean().default(false),
});

async function requireAuth() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

function parseStack(raw: FormDataEntryValue | null): string[] {
  if (typeof raw !== "string") return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

async function uploadIfPresent(formData: FormData, fallback: string): Promise<string> {
  const file = formData.get("imageFile");
  if (file instanceof File && file.size > 0) {
    const fd = new FormData();
    fd.append("file", file);
    const url = await uploadImage(fd);
    if (url) return url;
  }
  return fallback;
}

export async function createProject(formData: FormData) {
  await requireAuth();

  const imageUrl = await uploadIfPresent(
    formData,
    (formData.get("imageUrl") as string) || ""
  );

  const data = projectSchema.parse({
    title: formData.get("title"),
    description: formData.get("description"),
    stack: parseStack(formData.get("stack")),
    githubUrl: formData.get("githubUrl") ?? "",
    liveUrl: formData.get("liveUrl") ?? "",
    imageUrl,
    featured: formData.get("featured") === "on",
  });

  await prisma.project.create({
    data: {
      ...data,
      githubUrl: data.githubUrl || null,
      liveUrl: data.liveUrl || null,
      imageUrl: data.imageUrl || null,
    },
  });

  revalidatePath("/", "layout");
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function updateProject(id: string, formData: FormData) {
  await requireAuth();

  const imageUrl = await uploadIfPresent(
    formData,
    (formData.get("imageUrl") as string) || ""
  );

  const data = projectSchema.parse({
    title: formData.get("title"),
    description: formData.get("description"),
    stack: parseStack(formData.get("stack")),
    githubUrl: formData.get("githubUrl") ?? "",
    liveUrl: formData.get("liveUrl") ?? "",
    imageUrl,
    featured: formData.get("featured") === "on",
  });

  await prisma.project.update({
    where: { id },
    data: {
      ...data,
      githubUrl: data.githubUrl || null,
      liveUrl: data.liveUrl || null,
      imageUrl: data.imageUrl || null,
    },
  });

  revalidatePath("/", "layout");
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function deleteProject(formData: FormData) {
  await requireAuth();
  const id = formData.get("id");
  if (typeof id !== "string") throw new Error("Missing id");
  await prisma.project.delete({ where: { id } });
  revalidatePath("/", "layout");
  revalidatePath("/admin/projects");
}

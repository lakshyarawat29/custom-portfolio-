"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

const schema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  year: z.coerce.number().int().min(1900).max(2100),
  imageUrl: z.string().url().or(z.literal("")).optional(),
});

async function requireAuth() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

function parse(formData: FormData) {
  return schema.parse({
    title: formData.get("title"),
    description: formData.get("description"),
    year: formData.get("year"),
    imageUrl: formData.get("imageUrl") ?? "",
  });
}

export async function createAchievement(formData: FormData) {
  await requireAuth();
  const d = parse(formData);
  await prisma.achievement.create({
    data: { ...d, imageUrl: d.imageUrl || null },
  });
  revalidatePath("/", "layout");
  revalidatePath("/admin/achievements");
  redirect("/admin/achievements");
}

export async function updateAchievement(id: string, formData: FormData) {
  await requireAuth();
  const d = parse(formData);
  await prisma.achievement.update({
    where: { id },
    data: { ...d, imageUrl: d.imageUrl || null },
  });
  revalidatePath("/", "layout");
  revalidatePath("/admin/achievements");
  redirect("/admin/achievements");
}

export async function deleteAchievement(formData: FormData) {
  await requireAuth();
  const id = formData.get("id");
  if (typeof id !== "string") throw new Error("Missing id");
  await prisma.achievement.delete({ where: { id } });
  revalidatePath("/", "layout");
  revalidatePath("/admin/achievements");
}

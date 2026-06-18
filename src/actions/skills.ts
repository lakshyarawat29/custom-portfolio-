"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { SkillCategory } from "@prisma/client";

const schema = z.object({
  name: z.string().min(1),
  category: z.nativeEnum(SkillCategory),
  level: z.coerce.number().int().min(0).max(100),
});

async function requireAuth() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

function parse(formData: FormData) {
  return schema.parse({
    name: formData.get("name"),
    category: formData.get("category"),
    level: formData.get("level"),
  });
}

export async function createSkill(formData: FormData) {
  await requireAuth();
  const d = parse(formData);
  await prisma.skill.create({ data: d });
  revalidatePath("/", "layout");
  revalidatePath("/admin/skills");
  redirect("/admin/skills");
}

export async function updateSkill(id: string, formData: FormData) {
  await requireAuth();
  const d = parse(formData);
  await prisma.skill.update({ where: { id }, data: d });
  revalidatePath("/", "layout");
  revalidatePath("/admin/skills");
  redirect("/admin/skills");
}

export async function deleteSkill(formData: FormData) {
  await requireAuth();
  const id = formData.get("id");
  if (typeof id !== "string") throw new Error("Missing id");
  await prisma.skill.delete({ where: { id } });
  revalidatePath("/", "layout");
  revalidatePath("/admin/skills");
}

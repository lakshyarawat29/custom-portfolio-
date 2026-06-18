"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

const xpSchema = z.object({
  company: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
  startDate: z.coerce.date(),
  endDate: z.union([z.coerce.date(), z.literal("")]).optional(),
  logoUrl: z.string().url().or(z.literal("")).optional(),
});

async function requireAuth() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

function parse(formData: FormData) {
  const endRaw = formData.get("endDate");
  return xpSchema.parse({
    company: formData.get("company"),
    role: formData.get("role"),
    description: formData.get("description"),
    startDate: formData.get("startDate"),
    endDate: typeof endRaw === "string" && endRaw.length > 0 ? endRaw : "",
    logoUrl: formData.get("logoUrl") ?? "",
  });
}

export async function createExperience(formData: FormData) {
  await requireAuth();
  const d = parse(formData);
  await prisma.experience.create({
    data: {
      company: d.company,
      role: d.role,
      description: d.description,
      startDate: d.startDate,
      endDate: d.endDate instanceof Date ? d.endDate : null,
      logoUrl: d.logoUrl || null,
    },
  });
  revalidatePath("/", "layout");
  revalidatePath("/admin/experience");
  redirect("/admin/experience");
}

export async function updateExperience(id: string, formData: FormData) {
  await requireAuth();
  const d = parse(formData);
  await prisma.experience.update({
    where: { id },
    data: {
      company: d.company,
      role: d.role,
      description: d.description,
      startDate: d.startDate,
      endDate: d.endDate instanceof Date ? d.endDate : null,
      logoUrl: d.logoUrl || null,
    },
  });
  revalidatePath("/", "layout");
  revalidatePath("/admin/experience");
  redirect("/admin/experience");
}

export async function deleteExperience(formData: FormData) {
  await requireAuth();
  const id = formData.get("id");
  if (typeof id !== "string") throw new Error("Missing id");
  await prisma.experience.delete({ where: { id } });
  revalidatePath("/", "layout");
  revalidatePath("/admin/experience");
}

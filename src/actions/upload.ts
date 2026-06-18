"use server";

import { supabaseAdmin, STORAGE_BUCKET } from "@/lib/supabase";
import { auth } from "@/lib/auth";

export async function uploadImage(formData: FormData): Promise<string | null> {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  if (!supabaseAdmin) throw new Error("Supabase storage is not configured");

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return null;

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "png";
  const safeExt = /^[a-z0-9]+$/.test(ext) ? ext : "png";
  const path = `${Date.now()}-${crypto.randomUUID()}.${safeExt}`;

  const buffer = Buffer.from(await file.arrayBuffer());
  const { error } = await supabaseAdmin.storage
    .from(STORAGE_BUCKET)
    .upload(path, buffer, {
      contentType: file.type || "application/octet-stream",
      upsert: false,
    });
  if (error) throw new Error(`Upload failed: ${error.message}`);

  const { data } = supabaseAdmin.storage
    .from(STORAGE_BUCKET)
    .getPublicUrl(path);
  return data.publicUrl;
}

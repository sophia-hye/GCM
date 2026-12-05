"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function getAdminUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("gcm_profiles")
    .select("is_admin")
    .eq("id", user.id)
    .maybeSingle();
  return data?.is_admin === true ? user : null;
}

export async function approveSupporterRequest(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  const admin = await getAdminUser();
  if (!admin || !id) return;
  const supabase = await createClient();
  await supabase
    .from("gcm_supporter_requests")
    .update({
      status: "approved",
      note: null,
      decided_at: new Date().toISOString(),
      decided_by: admin.id,
    })
    .eq("id", id);
  revalidatePath("/admin/supporter-requests");
}

export async function rejectSupporterRequest(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  const note = String(formData.get("note") ?? "").trim() || null;
  const admin = await getAdminUser();
  if (!admin || !id) return;
  const supabase = await createClient();
  await supabase
    .from("gcm_supporter_requests")
    .update({
      status: "rejected",
      note,
      decided_at: new Date().toISOString(),
      decided_by: admin.id,
    })
    .eq("id", id);
  revalidatePath("/admin/supporter-requests");
}

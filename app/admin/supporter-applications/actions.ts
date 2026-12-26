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

async function setApplicationStatus(id: string, status: "approved" | "rejected" | "pending") {
  const admin = await getAdminUser();
  if (!admin || !id) return;
  const supabase = await createClient();
  await supabase.from("gcm_supporter_applications").update({ status }).eq("id", id);
  revalidatePath("/admin/supporter-applications");
}

export async function approveSupporterApplication(formData: FormData): Promise<void> {
  await setApplicationStatus(String(formData.get("id") ?? ""), "approved");
}

export async function rejectSupporterApplication(formData: FormData): Promise<void> {
  await setApplicationStatus(String(formData.get("id") ?? ""), "rejected");
}

export async function resetSupporterApplication(formData: FormData): Promise<void> {
  await setApplicationStatus(String(formData.get("id") ?? ""), "pending");
}

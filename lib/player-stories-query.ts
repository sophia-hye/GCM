import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/supabase/env";
import type { PlayerStory } from "@/lib/player-stories";

/**
 * 쿠키 없는 공개 읽기 클라이언트.
 * RLS(gcm_player_stories_select_published)에 따라 published=true 스토리만 조회된다.
 */
function readClient() {
  return createSupabaseClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function getPublishedStories(): Promise<PlayerStory[]> {
  const { data } = await readClient()
    .from("gcm_player_stories")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  return (data ?? []) as PlayerStory[];
}

export async function getStoryBySlug(slug: string): Promise<PlayerStory | null> {
  const { data } = await readClient()
    .from("gcm_player_stories")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  return (data as PlayerStory) ?? null;
}

/** 선수 프로필(/players/[slug])에서 성장 스토리 링크를 걸기 위해 사용 */
export async function getStoryByPlayerId(playerId: string): Promise<PlayerStory | null> {
  const { data } = await readClient()
    .from("gcm_player_stories")
    .select("slug, name, player_id, published")
    .eq("player_id", playerId)
    .eq("published", true)
    .maybeSingle();
  return (data as PlayerStory) ?? null;
}

-- 선수 전용 워크북 다운로드 요청/승인 테이블.
-- Supabase SQL Editor 에서 1회 실행. (비공개 스토리지 버킷 'workbooks' 는 별도 생성 — 아래 주석 참고)

create table if not exists public.gcm_workbook_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  workbook_slug text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  note text,                                   -- 관리자 메모(반려 사유 등)
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  decided_by uuid references auth.users (id),
  unique (user_id, workbook_slug)
);

alter table public.gcm_workbook_requests enable row level security;

-- 본인 요청은 조회/생성 가능, 관리자는 전체 조회·수정 가능
create policy "gwr_select_own" on public.gcm_workbook_requests
  for select using (auth.uid() = user_id);
create policy "gwr_insert_own" on public.gcm_workbook_requests
  for insert with check (auth.uid() = user_id);
create policy "gwr_update_own" on public.gcm_workbook_requests
  for update using (auth.uid() = user_id);
create policy "gwr_admin_all" on public.gcm_workbook_requests
  for all using (public.is_gcm_admin());

-- 비공개 스토리지 버킷 (public = false): 서명 URL 로만 접근.
-- (seed 스크립트에서도 생성하지만, 여기서도 멱등하게 보장)
insert into storage.buckets (id, name, public)
values ('workbooks', 'workbooks', false)
on conflict (id) do nothing;

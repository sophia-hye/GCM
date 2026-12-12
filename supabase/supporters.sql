-- GCM 공식 서포터즈 열람 권한 요청/승인 테이블.
-- 로그인 회원이 서포터즈 페이지 열람을 '요청' → 관리자가 '승인' 하면 /supporters 본문을 볼 수 있다.
-- Supabase SQL Editor 에서 1회 실행. (is_gcm_admin() 함수는 schema.sql 에서 이미 정의됨)

create table if not exists public.gcm_supporter_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  note text,                                   -- 관리자 메모(반려 사유 등)
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  decided_by uuid references auth.users (id),
  unique (user_id)                             -- 회원당 1건(서포터즈 멤버십은 단일)
);

alter table public.gcm_supporter_requests enable row level security;

-- 본인 요청은 조회/생성/수정 가능, 관리자는 전체 조회·수정 가능
create policy "gsr_select_own" on public.gcm_supporter_requests
  for select using (auth.uid() = user_id);
create policy "gsr_insert_own" on public.gcm_supporter_requests
  for insert with check (auth.uid() = user_id);
create policy "gsr_update_own" on public.gcm_supporter_requests
  for update using (auth.uid() = user_id);
create policy "gsr_admin_all" on public.gcm_supporter_requests
  for all using (public.is_gcm_admin());

-- 서포터즈 '가입 신청서'(gcm_supporter_applications)는 DB에 직접 생성되어 있음.
-- 아래는 추천 기반 모집 연출을 위한 '추천인(선택)' 컬럼 추가분(멱등).
alter table public.gcm_supporter_applications
  add column if not exists referrer text;
comment on column public.gcm_supporter_applications.referrer is '추천인(선택 입력) — 추천 기반 모집 연출용';

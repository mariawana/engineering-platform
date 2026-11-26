-- Repair the lesson-progress schema used by Areas of Study.
-- The original account-wide JSON progress table is retained for backward compatibility.
create table if not exists public.engineering_lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  field_name text not null,
  subject text not null,
  topic text not null,
  completed boolean not null default false,
  last_opened_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint engineering_lesson_progress_user_topic_unique
    unique (user_id, field_name, subject, topic)
);

create index if not exists engineering_lesson_progress_user_updated_idx
  on public.engineering_lesson_progress (user_id, updated_at desc);

alter table public.engineering_lesson_progress enable row level security;

drop policy if exists "Users can view their own lesson progress" on public.engineering_lesson_progress;
create policy "Users can view their own lesson progress"
  on public.engineering_lesson_progress for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own lesson progress" on public.engineering_lesson_progress;
create policy "Users can insert their own lesson progress"
  on public.engineering_lesson_progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own lesson progress" on public.engineering_lesson_progress;
create policy "Users can update their own lesson progress"
  on public.engineering_lesson_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own lesson progress" on public.engineering_lesson_progress;
create policy "Users can delete their own lesson progress"
  on public.engineering_lesson_progress for delete
  using (auth.uid() = user_id);

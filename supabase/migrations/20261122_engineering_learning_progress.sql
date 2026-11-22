-- Engineering Hub: account-wide learning progress
create table if not exists public.engineering_learning_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.engineering_learning_progress enable row level security;

drop policy if exists "Users can view their own learning progress" on public.engineering_learning_progress;
create policy "Users can view their own learning progress" on public.engineering_learning_progress for select using (auth.uid() = user_id);

drop policy if exists "Users can insert their own learning progress" on public.engineering_learning_progress;
create policy "Users can insert their own learning progress" on public.engineering_learning_progress for insert with check (auth.uid() = user_id);

drop policy if exists "Users can update their own learning progress" on public.engineering_learning_progress;
create policy "Users can update their own learning progress" on public.engineering_learning_progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- StudyHub persistence: study sets, attempts, and private user materials.
create table if not exists public.engineering_study_sets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  type text not null check (type in ('reviewer','quiz','exam','flashcards')),
  discipline text not null default 'General Engineering',
  subject text not null default '',
  source_name text not null default 'Manually created',
  content jsonb not null default '{}'::jsonb,
  source_excerpt text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists engineering_study_sets_user_created_idx
  on public.engineering_study_sets(user_id, created_at desc);
alter table public.engineering_study_sets enable row level security;
drop policy if exists "Users manage their own engineering study sets" on public.engineering_study_sets;
create policy "Users manage their own engineering study sets"
  on public.engineering_study_sets for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create table if not exists public.engineering_study_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  study_set_id uuid references public.engineering_study_sets(id) on delete set null,
  score numeric not null default 0,
  total_items integer not null default 0 check (total_items >= 0),
  answers jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists engineering_study_attempts_user_created_idx
  on public.engineering_study_attempts(user_id, created_at desc);
create index if not exists engineering_study_attempts_set_idx
  on public.engineering_study_attempts(study_set_id);
alter table public.engineering_study_attempts enable row level security;
drop policy if exists "Users manage their own engineering study attempts" on public.engineering_study_attempts;
create policy "Users manage their own engineering study attempts"
  on public.engineering_study_attempts for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create table if not exists public.study_materials (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  file_name text not null,
  storage_path text not null unique,
  category text not null default 'General Engineering',
  size_bytes bigint not null default 0 check (size_bytes >= 0),
  mime_type text not null default 'application/octet-stream',
  created_at timestamptz not null default now()
);
create index if not exists study_materials_user_created_idx
  on public.study_materials(user_id, created_at desc);
alter table public.study_materials enable row level security;
drop policy if exists "Users manage their own study materials" on public.study_materials;
create policy "Users manage their own study materials"
  on public.study_materials for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

insert into storage.buckets (id, name, public, file_size_limit)
values ('study-materials','study-materials',false,20971520)
on conflict (id) do update set public=false, file_size_limit=20971520;

drop policy if exists "Users can read their own study materials" on storage.objects;
create policy "Users can read their own study materials"
  on storage.objects for select
  using (bucket_id='study-materials' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "Users can upload their own study materials" on storage.objects;
create policy "Users can upload their own study materials"
  on storage.objects for insert
  with check (bucket_id='study-materials' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "Users can update their own study materials" on storage.objects;
create policy "Users can update their own study materials"
  on storage.objects for update
  using (bucket_id='study-materials' and (storage.foldername(name))[1]=auth.uid()::text)
  with check (bucket_id='study-materials' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "Users can delete their own study materials" on storage.objects;
create policy "Users can delete their own study materials"
  on storage.objects for delete
  using (bucket_id='study-materials' and (storage.foldername(name))[1]=auth.uid()::text);

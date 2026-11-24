-- Private, account-owned Civil Engineering project records and document storage.
create table if not exists public.engineering_civil_projects (
  user_id uuid not null references auth.users(id) on delete cascade,
  project_key text not null,
  records jsonb not null default '{"checklist":{},"documents":[],"revisions":[],"tasks":[]}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, project_key)
);

alter table public.engineering_civil_projects enable row level security;

drop policy if exists "Users can view their own civil projects" on public.engineering_civil_projects;
create policy "Users can view their own civil projects"
  on public.engineering_civil_projects for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own civil projects" on public.engineering_civil_projects;
create policy "Users can insert their own civil projects"
  on public.engineering_civil_projects for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own civil projects" on public.engineering_civil_projects;
create policy "Users can update their own civil projects"
  on public.engineering_civil_projects for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'civil-project-files',
  'civil-project-files',
  false,
  26214400,
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/acad',
    'application/dxf',
    'image/png',
    'image/jpeg',
    'text/csv',
    'text/plain',
    'application/octet-stream'
  ]
)
on conflict (id) do update
set public = false, file_size_limit = 26214400;

drop policy if exists "Users can read their own civil project files" on storage.objects;
create policy "Users can read their own civil project files"
  on storage.objects for select
  using (bucket_id = 'civil-project-files' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users can upload their own civil project files" on storage.objects;
create policy "Users can upload their own civil project files"
  on storage.objects for insert
  with check (bucket_id = 'civil-project-files' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users can update their own civil project files" on storage.objects;
create policy "Users can update their own civil project files"
  on storage.objects for update
  using (bucket_id = 'civil-project-files' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'civil-project-files' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users can delete their own civil project files" on storage.objects;
create policy "Users can delete their own civil project files"
  on storage.objects for delete
  using (bucket_id = 'civil-project-files' and (storage.foldername(name))[1] = auth.uid()::text);

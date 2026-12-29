-- Self Love Home sign-ups. Paste into Supabase > SQL Editor and press Run (once).
create table public.subscribers (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 80),
  email text not null check (char_length(email) <= 120 and email like '%_@_%'),
  app text not null check (app in ('WhatsApp','Telegram')),
  contact text not null check (char_length(contact) between 1 and 60)
);
-- Visitors may only ADD a row. They cannot read, change or delete anything.
alter table public.subscribers enable row level security;
revoke all on public.subscribers from anon, authenticated;
grant insert (name, email, app, contact) on public.subscribers to anon;
create policy "visitors can subscribe" on public.subscribers
  for insert to anon with check (true);

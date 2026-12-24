-- Isi artikel khusus member. Hanya akun yang sudah masuk yang bisa membaca, dan tidak ada
-- akun website yang bisa menulis. Penulisan dilakukan dari dashboard Supabase.
create table public.artikel_member (
  slug text primary key check (slug ~ '^[a-z0-9-]+$'),
  isi text not null,
  terbit boolean not null default false,
  diperbarui timestamptz not null default now()
);

alter table public.artikel_member enable row level security;
revoke all on public.artikel_member from anon, authenticated;
grant select on public.artikel_member to authenticated;

create policy "artikel terbit untuk member" on public.artikel_member for select to authenticated
  using (terbit);

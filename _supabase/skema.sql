-- Database Progres Koi (penggilakoi.my.id/progres-koi/)
-- Jalankan sekali di Supabase: SQL Editor > New query > tempel semua > Run.
-- Setiap akun hanya bisa membaca dan mengubah datanya sendiri.
begin;

create table public.koi (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  no integer not null default 1 check (no between 1 and 99999),
  nama text not null default '' check (char_length(nama) <= 60),
  jenis text not null check (char_length(jenis) between 1 and 60),
  breeder text not null default '' check (char_length(breeder) <= 80),
  kelamin text not null default 'Belum diketahui' check (kelamin in ('Belum diketahui', 'Male', 'Female')),
  asal text not null default 'Lokal' check (asal in ('Lokal', 'Import')),
  tgl date not null,
  cm numeric(4, 1) not null check (cm > 0 and cm <= 150),
  jadwal smallint not null default 1 check (jadwal in (1, 2, 3)),
  media jsonb not null default '[]' check (jsonb_typeof(media) = 'array' and octet_length(media::text) <= 10000),
  dibuat timestamptz not null default now(),
  unique (id, user_id)
);

create table public.cek (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  koi_id uuid not null,
  tgl date not null,
  cm numeric(4, 1) not null check (cm > 0 and cm <= 150),
  catatan text not null default '' check (char_length(catatan) <= 1000),
  media jsonb not null default '[]' check (jsonb_typeof(media) = 'array' and octet_length(media::text) <= 10000),
  dibuat timestamptz not null default now(),
  -- cek hanya boleh menempel pada koi milik akun yang sama
  foreign key (koi_id, user_id) references public.koi (id, user_id) on delete cascade
);

create index koi_user on public.koi (user_id);
create index cek_user on public.cek (user_id);
create index cek_koi on public.cek (koi_id, user_id);

alter table public.koi enable row level security;
alter table public.cek enable row level security;

create policy "koi milik sendiri" on public.koi for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "cek milik sendiri" on public.cek for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

revoke all on public.koi, public.cek from anon, authenticated;
grant select, insert, update, delete on public.koi, public.cek to authenticated;

-- Fungsi bantu di skema yang tidak dibuka ke internet.
create schema if not exists privat;
revoke all on schema privat from public;
grant usage on schema privat to authenticated;

-- Batas per akun: 100 koi dan 3000 cek, supaya paket gratis tidak dihabiskan satu akun.
create function privat.batas_baris() returns trigger
language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
  execute format('select count(*) from public.%I where user_id = $1', tg_table_name) into n using new.user_id;
  if n >= tg_argv[0]::integer then
    raise exception 'batas_data' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke all on function privat.batas_baris() from public;

create trigger batas_koi before insert on public.koi for each row execute function privat.batas_baris(100);
create trigger batas_cek before insert on public.cek for each row execute function privat.batas_baris(3000);

-- Foto: bucket tertutup, hanya JPG, maksimal 2 MB per file, di folder bernama id akun.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('foto', 'foto', false, 2097152, array['image/jpeg']);

-- Batas 200 foto per akun. Tiap foto punya versi kecil, jadi 400 file. Ubah angkanya di sini.
create function privat.boleh_unggah() returns boolean
language sql stable security definer set search_path = '' as $$
  select count(*) < 400 from storage.objects
  where bucket_id = 'foto' and (storage.foldername(name))[1] = (select auth.uid())::text
$$;
revoke all on function privat.boleh_unggah() from public;
grant execute on function privat.boleh_unggah() to authenticated;

create policy "foto lihat" on storage.objects for select to authenticated
  using (bucket_id = 'foto' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "foto unggah" on storage.objects for insert to authenticated
  with check (bucket_id = 'foto' and (storage.foldername(name))[1] = (select auth.uid())::text and (select privat.boleh_unggah()));
create policy "foto hapus" on storage.objects for delete to authenticated
  using (bucket_id = 'foto' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- Hapus akun sendiri. Aplikasi menghapus fotonya dulu, lalu memanggil fungsi ini.
create function public.hapus_akun() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'belum masuk';
  end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.hapus_akun() from public, anon;
grant execute on function public.hapus_akun() to authenticated;

commit;

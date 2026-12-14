create table public.sugestoes (
  id uuid primary key default gen_random_uuid(),
  titulo text not null check (length(trim(titulo)) between 1 and 80),
  descricao text not null check (length(trim(descricao)) between 1 and 500),
  criada_em timestamptz not null default now()
);
alter table public.sugestoes enable row level security;
revoke all on public.sugestoes from public, anon, authenticated;
grant select, insert (titulo, descricao) on public.sugestoes to anon, authenticated;
create policy "Leitura pública" on public.sugestoes for select to anon, authenticated using (true);
create policy "Envio público" on public.sugestoes for insert to anon, authenticated with check (true);

insert into public.sugestoes (titulo, descricao) values
('Clube de leitura', 'Escolher um livro por mês e conversar sobre ele no intervalo.'),
('Horta coletiva', 'Usar o espaço ao lado da cantina para plantar temperos.'),
('Feira de trocas', 'Organizar uma manhã de troca de livros e materiais escolares.');
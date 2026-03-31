# Beatriz Rosseti Site

Site premium em Next.js para professora de ingles com:

- Home com foco em conversao
- Paginas institucionais completas
- Blog e materiais gratuitos
- Teste de nivel com resultado
- Formularios de contato e captura de leads
- Login, area do aluno e painel administrativo basico
- Base pronta para Supabase e deploy na Vercel

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Componentes em estilo `shadcn/ui`
- Supabase
- Vercel

## Rodar localmente

```bash
cmd /c npm install
cmd /c npm run dev
```

## Configuracao

1. Copie `.env.example` para `.env.local`.
2. Preencha as chaves do Supabase.
3. Rode o SQL de `supabase/schema.sql` no projeto Supabase.

## Arquitetura

Veja `docs/site-architecture.md`.

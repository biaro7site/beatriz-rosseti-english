# Estrutura de pastas

```text
src/
  app/
    admin/
    api/
    area-do-aluno/
    aula-experimental/
    aulas/
    blog/
    contato/
    depoimentos/
    faq/
    login/
    materiais-gratuitos/
    metodologia/
    sobre/
    teste-de-nivel/
  components/
    dashboard/
    forms/
    site/
    ui/
  content/
    site.ts
  lib/
    supabase.ts
    utils.ts
supabase/
  schema.sql
docs/
  site-architecture.md
```

# Layout e componentes

- `ui/`: primitives reutilizaveis no estilo shadcn/ui.
- `site/`: navbar, footer, container e titulos de secao.
- `forms/`: captura de leads, contato, login e teste de nivel.
- `dashboard/`: area do aluno e painel administrativo basico.

# Fluxo de navegacao

1. O visitante entra pela `Home`.
2. Segue para `Aula experimental`, `Teste de nível`, `Contato`, `Aulas` ou `Blog`.
3. Converte via formulario, WhatsApp ou link de agendamento.
4. Apos a matricula, acessa `Login` e entra na `Área do aluno`.
5. O backoffice inicial pode evoluir a partir da rota `Admin`.

# Spec 033: Página do Programa Empresário no CRM

**Status:** Proposta (2026-12-06). Decisões tomadas pelo Issei em 2026-12-06 (D1–D8 do plano em
`/mnt/project-files/programa-empresario/plano-spec-programa-empresario.md`).
**Data:** 2026-12-06
**Relaciona-se com:** Spec 032 (marcador `formulario`, `RequerAnalise`), Spec 006 (contrato
`POST /integrations/site/leads`), Spec 023 (perfil indefinido), Spec 024 (e-mail do cadastro),
Spec 030 §5 (faixas de `tamanho_equipe`), Spec 017/021/025 (agendamento), Spec 026 (MCP), ADR 0008
(valor fora do catálogo); site: `docs/specs/pages/programa-empresario.md`.

## 1. Objetivo

O site ganha uma terceira página de entrada, `/programa-empresario`, com formulário embutido. Depois
do envio, **o CRM decide** (D2) se a pessoa agenda na hora ou se o lead passa por análise, pelo
faturamento informado:

| Faturamento | Resultado |
|---|---|
| R$ 30 mil a R$ 100 mil/mês, R$ 100 mil a R$ 300 mil/mês, Acima de R$ 300 mil/mês | link de agenda, como o formulário antigo |
| Até R$ 30 mil/mês (ou faturamento nulo) | em análise, como a `/analise` e o gerente |

Nada muda para o `formulario.html` nem para a `/analise`.

## 2. O que o formulário novo envia

O JSON da `/analise` (Spec 032 §2), com estas diferenças:

| Campo | `/analise` | `/programa-empresario` |
|---|---|---|
| `email` | sim | **sim** (D1) |
| `faturamento_mensal` | catálogo | mesmo catálogo |
| `tamanho_equipe` | catálogo atual | **faixas novas** (§5 R3): "Menos de 3 funcionários", "3 a 10 funcionários", "11 a 20 funcionários", "Mais de 20 funcionários" |
| `modelo_negocio` | vazio | **catálogo** (Agência / Assessoria … Outro), sem `modelo_negocio_outro` |
| `maior_problema_gestao` | sempre `"Outro"` + texto | `"Outro"` + texto quando a pergunta aberta (opcional) é respondida; vazio quando não |
| `formulario` | `"analise"` | **`"programa"`** |

Sem mudança no CRM, hoje esse lead entraria com `tamanho_equipe` nulo e em `rejected`, `formulario`
nulo e em `rejected`, e receberia agenda mesmo com "Até R$ 30 mil/mês".

## 3. Decisões (já tomadas)

- **D1.** O formulário tem e-mail (o CRM continua exigindo; o convite do Google Agenda vai por e-mail).
- **D2.** O corte de faturamento fica no CRM, em `RequerAnalise`; o site só mostra o que o `/link`
  responder.
- **D3.** As faixas de tamanho do time são as do briefing; o CRM as acrescenta ao catálogo.
- **D4.** Lembretes no WhatsApp (véspera e dia) ficam manuais, pela Talita. Fora desta spec.
- **D8.** O convite continua "Diagnóstico Operacional - [nome]" (`calendar.go`, sem mudança).

## 4. Regras

- **R1. Catálogo de `formulario`:** `{"analise", "programa"}` (`FormularioPrograma = "programa"`).
  Demais comportamentos da Spec 032 R1 iguais.
- **R2. `RequerAnalise(posicao, modelo, desafio, formulario, faturamento)`** ganha o faturamento:
  - `formulario = "programa"`: verdadeiro **só** quando `faturamento` é `"Até R$ 30 mil/mês"` ou nulo.
    `PerfilIndefinido` (Spec 023) **não** se aplica a esse lead: o briefing diz que só o faturamento
    decide, e um lead com segmento "Outro" que respondeu a pergunta aberta (`maior_desafio = "Outro"`)
    cairia em análise mesmo faturando acima de R$ 30 mil. `posicao` é sempre vazia nesse formulário.
  - demais formulários: regra de hoje, inalterada (gerente, perfil indefinido, `analise`).
  - As duas chamadas (`CriarEEnviarLink` em `agendamento_job.go` e `Link` em
    `agendamento_sem_horario.go`) passam a ler `faixa_faturamento` do lead.
- **R3. Faixas de `tamanho_equipe`:** as 4 faixas novas entram em `siteCatalog["tamanho_equipe"]`
  como um terceiro grupo (`faixasEquipePrograma`), ao lado de `faixasEquipe` e `faixasEquipeLegadas`.
  `ProfileOptions()["pessoas_time"]` continua com `faixasEquipe` (o "Editar dados" oferece as faixas do
  formulário principal; um lead do programa mostra o valor gravado, como já acontece com as legadas).
- **R4. E-mail do cadastro** (Spec 024): `timeCom` ganha as 4 faixas no mesmo padrão das atuais
  ("um time de menos de 3 pessoas", "um time de 3 a 10 pessoas", "um time de 11 a 20 pessoas",
  "um time de mais de 20 pessoas"). O lead em análise recebe a confirmação com o texto de hoje
  ("Diagnóstico Operacional"); o que agenda recebe o e-mail com link de hoje, com o parágrafo por
  segmento. Nenhum texto novo de produto.
- **R5. Completar parcial pelo e-mail** (`UpsertSiteLead`): igual à Spec 032 R3 (`formulario` do
  envio final).
- **R6. Rótulos:** detalhe do lead mostra "Formulário: Programa Empresário"; card do Kanban recebe o
  selo "Programa" no mesmo padrão do selo "Análise"; MCP expõe o valor `programa` onde já expõe
  `formulario`.

## 5. Dados

Sem migration: a coluna `leads.formulario` (0021) já existe e é `varchar` sem `CHECK`. Os valores
novos de `tamanho_equipe` também cabem em `pessoas_time` (`varchar`). Conferir na implementação que
não há `CHECK`/enum em nenhuma das duas colunas; se houver, migration aditiva com `.down.sql`.

## 6. API e contratos

- `docs/openapi/integracao-site.json`: `formulario.enum` += `"programa"`; `tamanho_equipe.enum` += as 4
  faixas novas (versão menor, aditiva).
- `leads-e-paineis.json` / `crm-api.json`: sem mudança de forma (strings).
- Importação da planilha (Spec 011): aceita "Programa Empresário"/`programa` na coluna "Formulário".

## 7. Painéis

Fora desta spec, como na Spec 032 §8. Efeito conhecido: gráficos que agrupam por `pessoas_time`
passam a ter até 10 faixas (4 atuais, 2 legadas, 4 do programa) que não se somam entre si. Conferir
na implementação se algum gráfico agrupa por porte; se agrupar, registrar como pendência para uma
spec de painel.

## 8. Riscos e bordas

1. **Ordem de deploy: CRM antes do site.** Site antes: todo lead do programa recebe agenda, inclusive
   "Até R$ 30 mil/mês".
2. **Lead liberado depois da análise** ("Reenviar link") agenda pelo `/agendar` e não vê a página de
   confirmação com vídeo do site. Aceito (spec do site §6).
3. **Faturamento nulo** (valor fora do catálogo, só possível com site desatualizado): conta como em
   análise. Lado seguro.
4. **Mesmo e-mail em dois formulários:** como hoje (dois leads completos; parcial é completado).
5. **Agendamento desligado** (`agendamento_config.ativo = false`): `/link` responde 409; o site mostra a
   tela de análise. Aceito.

## 9. Critérios de aceite (reprováveis)

1. `SiteForm.Normalize`: `formulario = "programa"` grava `programa`; as 4 faixas novas gravam o valor
   sem `rejected`; os casos da Spec 032 continuam (teste de tabela).
2. `RequerAnalise` (teste de tabela): `programa` + cada uma das 4 faixas de faturamento → só "Até R$ 30
   mil/mês" e nulo são verdadeiros; `programa` + `modelo "Outro"` + `desafio "Outro"` + "R$ 30 mil a R$
   100 mil/mês" → **falso**; gerente, perfil indefinido e `analise` inalterados.
3. `Link`: lead `programa` acima de R$ 30 mil → `{token, envio_email}`; até R$ 30 mil → `{em_analise:
   true, envio_email}` sem linha em `agendamento_links`.
4. `CriarEEnviarLink`: lead `programa` acima de R$ 30 mil → 1 e-mail com link e o parágrafo com "um
   time de 3 a 10 pessoas" (fixture); até R$ 30 mil → 1 e-mail de confirmação, 0 links. Testes
   `TestC023_*`, `TestC025_*`, gerente e Spec 032 passam sem mudança.
5. Contrato: `integracao-site.json` aceita o payload real (fixture copiada de
   `tests/programa-empresario.spec.js` do site); payloads antigo e `/analise` continuam válidos.
6. Detalhe do lead mostra "Programa Empresário"; Kanban mostra o selo (teste de tela).
7. Gate verde.

## 10. Ordem de entrega

1. CRM: esta spec, PR e deploy pela CI.
2. Site: Apps Script com o rótulo "Programa Empresário" (Issei republica o Web App).
3. Site: página `/programa-empresario` (quando as pendências da spec do site §9 fecharem).
4. Conferência em produção com um lead de teste de cada faixa, apagado depois (lixeira, Spec 018),
   com a autorização do Issei.

## Allowlist de implementação

- Paths: `src/domain/site_form.go`, `src/domain/site_form_test.go`, `src/domain/agendamento_regras.go`,
  `src/domain/agendamento_regras_test.go`, `src/domain/email_cadastro.go`,
  `src/domain/email_cadastro_test.go`, `src/domain/pagina_programa_test.go`,
  `src/application/agendamento_job.go`, `src/application/agendamento_sem_horario.go`,
  `src/application/*_test.go`, `src/infrastructure/postgres/*_test.go`, `src/cmd/import-planilha/`,
  `src/mcp/tools.go`, `src/mcp/*_test.go`, `tests/integration/pagina_programa_test.go`,
  `docs/openapi/integracao-site.json`, `web/src/screens/LeadDetailScreen.tsx`,
  `web/src/screens/KanbanScreen.tsx`, `web/src/components/`, `web/src/**/*.test.tsx`,
  `web/src/test/fixtures.tsx`, `specs/`, `.claude/rules/domain.md` (linha no mapa: "Página do
  Programa Empresário, corte por faturamento → 033")
- Efeitos proibidos: push e PR sem instrução do Issei, `cdk deploy/destroy`, escrita no banco de
  produção, migration aplicada à mão.
- Tools MCP permitidas: nenhuma.

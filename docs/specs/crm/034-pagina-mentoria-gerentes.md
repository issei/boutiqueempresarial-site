# Spec 034: Página da Mentoria de Gestão (gerentes) no CRM

**Status:** Proposta (2026-12-06). Decisões M1–M3 tomadas pelo Issei em 2026-12-06 (plano em
`/mnt/project-files/mentoria-gerente/plano-spec-mentoria-gerente.md`).
**Data:** 2026-12-06
**Relaciona-se com:** Spec 033 (página do Programa, mesma mecânica), Spec 032 (marcador `formulario`,
`RequerAnalise`), Spec 030 (caminho do gerente, §11 renda, §12 perguntas abertas), Spec 006 (contrato
`POST /integrations/site/leads`), Spec 024 (e-mail do cadastro), Spec 017/021/025 (agendamento),
Spec 026 (MCP), ADR 0008 (valor fora do catálogo); site: `docs/specs/pages/mentoria-gerentes.md`.

## 1. Objetivo

O site ganha a página `/mentoria-gerentes`, de uma mentoria individual para gerentes, coordenadores e
supervisores. O formulário embutido manda os dados do **caminho do gerente** que o CRM já guarda
(Spec 030) e um campo novo, **cargo**. Depois do envio, **o CRM decide** pela renda da pessoa se ela
agenda na hora ou se o lead passa por análise:

| Renda (`faturamento_gerente`) | Resultado |
|---|---|
| R$ 8 a 12 mil, R$ 12 a 20 mil, Acima de R$ 20 mil | link de agenda |
| Até R$ 3 mil, R$ 3 a 5 mil, R$ 5 a 8 mil (ou nula) | em análise |

O convite e os e-mails desse lead usam o nome **"Diagnóstico de Gestão de Equipes"** (M2). Nada muda
para os demais formulários.

## 2. O que o formulário novo envia

O JSON da Spec 006, com:

| Campo | Valor |
|---|---|
| `formulario` | **`"mentoria"`** (novo no catálogo) |
| `posicao` | `PosicaoGerente` ("Lidero um time na empresa (gerente, coordenador, supervisor)") |
| `vinculo` | `CLT` · `PJ` (catálogo atual) |
| `cargo` | **novo:** `Supervisor(a)` · `Coordenador(a)` · `Gerente` · `Outro` |
| `faturamento_gerente` | catálogo atual (Spec 030 §11); o site mostra outra redação e envia este valor |
| `maior_desafio_gerente_outro` | texto livre da pergunta opcional; `maior_desafio_gerente` vazio (Spec 030 §12); os dois vazios quando não respondida |
| `email`, `nome_completo`, `whatsapp`, atribuição | como hoje |
| campos do empresário, `pessoas_lideradas`, `objetivo_12m*` | vazios |

Sem mudança no CRM, esse lead entraria com `cargo` e `formulario` em `rejected` e iria **sempre** para
análise (Spec 030 D7: todo gerente passa por análise).

## 3. Decisões (já tomadas)

- **M1.** O lead entra no mesmo funil, com o bloco do gerente que já existe, uma coluna nova `cargo`
  e o selo "Mentoria". Só a renda decide agenda × análise.
- **M2.** Para `formulario = "mentoria"`, o nome do produto no convite e nos e-mails é
  "Diagnóstico de Gestão de Equipes". Troca só do nome, sem frase nova; os demais leads não mudam.
- **M3.** Página `/mentoria-gerentes` (site).
- Herdadas do Programa (Spec 033): e-mail obrigatório no formulário (D1); corte no CRM, o site só
  lê o `/link` (D2); lembretes de WhatsApp manuais pela Talita (D4).

## 4. Regras

- **R1. Catálogo de `formulario`:** `{"analise", "programa", "mentoria"}`
  (`FormularioMentoria = "mentoria"`). Se a Spec 033 ainda não estiver implementada, esta spec entra
  sem `programa` e as duas convivem sem conflito.
- **R2. Catálogo de `cargo`:** lista fechada acima, em `siteCatalog` e `ProfileOptions`. Campo do
  caminho do gerente (Spec 030 §4.3): gravado só com `posicao` de gerente; fora disso, `rejected`.
  Lead anterior fica nulo (I8).
- **R3. `RequerAnalise`** ganha a renda do gerente (junto com o faturamento da Spec 033; recomenda-se
  passar a receber um struct `PerfilAnalise` com os campos em vez de crescer a lista de parâmetros):
  - `formulario = "mentoria"`: verdadeiro **só** quando `faturamento_gerente` é `Até R$ 3 mil`,
    `R$ 3 a 5 mil`, `R$ 5 a 8 mil` ou nulo. **Sobrepõe** `CaminhoGerente` (Spec 030 D7) e
    `PerfilIndefinido` (Spec 023) para esse lead.
  - demais formulários: regra de hoje (e a da Spec 033), inalterada. Um gerente do
    `formulario.html` continua sempre em análise.
  - As duas chamadas (`CriarEEnviarLink` em `agendamento_job.go` e `Link` em
    `agendamento_sem_horario.go`) passam a ler `faturamento_gerente` do lead.
- **R4. Nome do produto por formulário (M2):** uma função de domínio
  `NomeProduto(formulario) string` devolve "Diagnóstico de Gestão de Equipes" para `mentoria` e
  "Diagnóstico Operacional" para os demais (a `/analise` mantém "Análise de Operação e Equipe" onde
  já usa, Spec 032 R4). Usos:
  - **Convite** (`google/calendar.go`): `"Diagnóstico de Gestão de Equipes · " + nome` para
    `mentoria` (com "·", como no briefing); os demais seguem `"Diagnóstico Operacional - " + nome`.
  - **E-mail com link** (primeiro envio): o lead da mentoria **não** usa os textos editáveis da Spec
    024 (eles falam do empresário e de "Diagnóstico Operacional"); recebe o assunto e o corpo padrão
    (`AssuntoEmailPadrao`, `CorpoEmailPadrao`) com o nome do produto trocado: "Agende seu Diagnóstico
    de Gestão de Equipes" / "Recebemos o seu cadastro. Escolha o melhor dia e horário para o seu
    Diagnóstico de Gestão de Equipes." Sem parágrafo de fechamento (já é omitido quando faltam time e
    faturamento).
  - **Lembrete e "sem horário"** (`MontarEmailLink`, `MontarEmailSemHorario`) e **confirmação de
    análise** (`MontarEmailConfirmacao`: "do seu Diagnóstico de Gestão de Equipes"): mesmo texto de
    hoje com o nome trocado.
- **R5. Completar parcial pelo e-mail** (`UpsertSiteLead`): igual à Spec 032 R3.
- **R6. Rótulos:** detalhe do lead mostra "Formulário: Mentoria de Gestão" e "Cargo" no bloco do
  gerente (depois de "Vínculo"); "Editar dados" oferece o catálogo de cargo; card do Kanban recebe o
  selo "Mentoria" no padrão do selo "Análise"; MCP expõe `formulario = mentoria` e `cargo`.
- **R7. Meta:** a renda e o cargo **não** vão à Meta (Spec 030 D9). O Apps Script manda só
  `lead_formulario = "mentoria"`.

## 5. Dados

Migration `0022_lead_cargo` (só acrescenta; `.down.sql` remove a coluna; não destrutiva):

| Coluna em `leads` | Tipo | Valores |
|---|---|---|
| `cargo` | `varchar` nula | `Supervisor(a)` · `Coordenador(a)` · `Gerente` · `Outro` |

`formulario` não precisa de migration (coluna 0021, `varchar` sem `CHECK`). Se a Spec 033 tiver
reservado o número 0022, esta usa o próximo livre.

## 6. API e contratos

- `docs/openapi/integracao-site.json`: `formulario.enum` += `"mentoria"`; campo `cargo` com o enum
  (versão menor, aditiva).
- `leads-e-paineis.json` / `crm-api.json`: `cargo` no lead e no `PATCH` de dados (aditivo).
- Importação da planilha (Spec 011): coluna "Cargo" opcional; "Mentoria de Gestão"/`mentoria` na
  coluna "Formulário".

## 7. Painéis

Fora desta spec. Efeitos conhecidos: o painel de marketing já separa o perfil gerente (Spec 008 v2),
então os leads da mentoria aparecem nesse perfil; o painel comercial conta a mentoria junto com o
Diagnóstico Operacional. Separar por produto é spec futura (alternativa descartada em M1).

## 8. Riscos e bordas

1. **Ordem de deploy: CRM antes do site.** Site antes: `cargo` e `formulario` em `rejected`, e todo
   lead vai para análise (inclusive acima de R$ 8 mil), com convite de "Diagnóstico Operacional".
2. **Lead liberado depois da análise** ("Reenviar link") agenda pelo `/agendar` e não vê a página de
   confirmação com vídeo. Aceito (spec do site §6). O convite sai com o nome da mentoria (R4 lê
   `formulario` do lead).
3. **Renda nula** (só com site desatualizado): em análise. Lado seguro.
4. **Textos editáveis da Spec 024 alterados pela equipe** não afetam o lead da mentoria (R4).
   Documentar na tela de Configurações? Fora desta spec; registrar como pendência se a Talita pedir
   texto próprio para a mentoria.
5. **Duração e agenda** são as mesmas do Diagnóstico (configuração única); o briefing promete 45
   minutos. Conferir `duracao_min` em produção antes do lançamento.
6. **Agendamento desligado:** `/link` responde 409; o site mostra a tela de análise.

## 9. Critérios de aceite (reprováveis)

1. `SiteForm.Normalize`: `formulario = "mentoria"` grava `mentoria`; `cargo` grava cada um dos 4
   valores com `posicao` de gerente e cai em `rejected` com `posicao` de empresário; casos das Specs
   030/032/033 continuam (teste de tabela).
2. `RequerAnalise` (teste de tabela): `mentoria` + cada uma das 6 faixas → só as 3 até R$ 8 mil e
   nulo são verdadeiros; `mentoria` + `posicao` gerente + "R$ 8 a 12 mil" → **falso**; gerente do
   formulário antigo com "Acima de R$ 20 mil" → **verdadeiro** (inalterado).
3. `Link`: lead `mentoria` acima de R$ 8 mil → `{token, envio_email}`; até R$ 8 mil →
   `{em_analise: true, envio_email}` sem linha em `agendamento_links`.
4. `CriarEEnviarLink`: lead `mentoria` acima de R$ 8 mil → 1 e-mail com assunto "Agende seu
   Diagnóstico de Gestão de Equipes", sem "Diagnóstico Operacional" no corpo, mesmo com textos da
   Spec 024 salvos; até R$ 8 mil → 1 confirmação com "do seu Diagnóstico de Gestão de Equipes", 0
   links. Testes `TestC023_*`, `TestC024_*`, `TestC025_*`, gerente e Specs 032/033 passam sem mudança.
5. Convite: lead `mentoria` → `summary` "Diagnóstico de Gestão de Equipes · Paula Silva"; demais →
   "Diagnóstico Operacional - Paula Silva" (teste atual inalterado).
6. Contrato: `integracao-site.json` aceita o payload real (fixture copiada de
   `tests/mentoria-gerentes.spec.js` do site); payloads antigo, `/analise` e programa continuam válidos.
7. Migration 0022 `up`/`down` no gate; detalhe do lead mostra "Mentoria de Gestão" e "Cargo"; Kanban
   mostra o selo (teste de tela).
8. Gate verde.

## 10. Ordem de entrega

1. CRM: esta spec (pode ir no mesmo PR da Spec 033), PR e deploy pela CI.
2. Site: Apps Script com rótulo "Mentoria de Gestão" e coluna "Cargo" (Issei republica o Web App).
3. Site: página `/mentoria-gerentes` (quando as pendências da spec do site §9 fecharem).
4. Conferência em produção com um lead de teste acima e um abaixo de R$ 8 mil, apagados depois
   (lixeira, Spec 018), com a autorização do Issei.

## Allowlist de implementação

- Paths: `db/migrations/0022_lead_cargo.up.sql`, `db/migrations/0022_lead_cargo.down.sql`,
  `src/domain/site_form.go`, `src/domain/site_form_test.go`, `src/domain/agendamento_regras.go`,
  `src/domain/agendamento_regras_test.go`, `src/domain/email_cadastro.go`,
  `src/domain/email_cadastro_test.go`, `src/domain/pagina_mentoria_test.go`,
  `src/domain/lead*.go` (campo `cargo`), `src/application/agendamento_job.go`,
  `src/application/agendamento_sem_horario.go`, `src/application/lead_patch.go`,
  `src/application/*_test.go`, `src/infrastructure/google/calendar.go`,
  `src/infrastructure/google/calendar_test.go`, `src/infrastructure/postgres/` (leitura/escrita de
  `cargo`), `src/cmd/import-planilha/`, `src/mcp/tools.go`, `src/mcp/*_test.go`,
  `tests/integration/pagina_mentoria_test.go`, `docs/openapi/`, `web/src/screens/LeadDetailScreen.tsx`,
  `web/src/screens/KanbanScreen.tsx`, `web/src/components/`, `web/src/**/*.test.tsx`,
  `web/src/test/fixtures.tsx`, `specs/`, `.claude/rules/domain.md` (linha no mapa: "Página da Mentoria
  de Gestão, cargo, corte por renda do gerente → 034")
- Efeitos proibidos: push e PR sem instrução do Issei, `cdk deploy/destroy`, escrita no banco de
  produção, migration aplicada à mão.
- Tools MCP permitidas: nenhuma.

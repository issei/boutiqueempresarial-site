# Plano de desenvolvimento: páginas Programa Empresário e Mentoria de Gestão

**Data:** 2026-12-06 · **Tipo:** plano (nada implementado, nada commitado)
**Specs seguidas:** site `docs/specs/pages/programa-empresario.md`, `pages/mentoria-gerentes.md`,
`design/programa-empresario.md`, `design/mentoria-gerentes.md`, `adr-marca-talita-issei-programa.md`
(todas em `D:\projetos\boutiqueempresarial-site`, ainda não commitadas); CRM Spec 033 e Spec 034
(só em `/mnt/project-files/programa-empresario/crm/specs/` e `/mnt/project-files/mentoria-gerente/crm/specs/`).
**Regras:** SDD e `CLAUDE.md` dos dois repositórios; copy literal; código só no Claude Code local
(sessão Remote Control); push, PR, merge, deploy e republicação do Apps Script só com decisão do Issei.

---

## 0. Resumo da ordem

| # | Fatia | Repositório | Depende de | Pode começar | Vai ao ar quando |
|---|---|---|---|---|---|
| F0 | Specs, ADR e exceção AEO commitadas (só docs) | site | — | já | merge (docs não mudam o site) |
| F1 | Spec 033 + Spec 034 no CRM (um PR, dois commits) | CRM | — | já | CI do CRM (gate → deploy → merge automático) |
| F2 | Apps Script: rótulos "Programa Empresário" e "Mentoria de Gestão", coluna "Cargo", `lead_formulario` | site (`apps_script_atualizado.gs`) | F1 no ar | depois de F1 | Issei republica o Web App |
| F3 | Base comum + página `/programa-empresario` | site | F1 (testes usam a fixture de F1) | depois de F1 em PR | **segura o merge** até os bloqueios do §7 |
| F4 | Página `/mentoria-gerentes` | site | F3 (empilhada no ramo de F3) | depois de F3 | junto com F3 ou depois |
| F5 | Páginas de confirmação com vídeo (as duas) | site | vídeo + texto da Talita | quando o material chegar | no mesmo deploy de F3/F4 |
| F6 | CloudFront Function (`MARKDOWN_MAP`) publicada | site (script local) | F3/F4 no S3 | depois do deploy do site | Issei roda o script |
| F7 | Conferência em produção (leads de teste acima e abaixo do corte, apagados depois) | CRM + site | F1–F6 | depois do lançamento | com autorização do Issei |

**Ponto que manda no calendário:** no site, merge na `main` é lançamento (o `deploy.yml` publica tudo
de `src/` e a página entra no sitemap). Por isso F3 a F5 ficam em PR aberto até os bloqueios
fecharem; o CRM (F1) pode ir ao ar antes, porque sem a página ninguém manda `formulario = programa`
ou `mentoria`.

---

## 1. Estado de partida (conferido no código, `main` de hoje)

- Site `main` em `85d681c` (PR #66); CRM `main` em `3c9725e` (PR #103).
- Specs do site existem só na pasta local (não commitadas), junto com o material bruto
  (`pages/programa empresario/` e `pages/mentoria gerente/`: briefings, layouts em PDF, fotos).
  Nenhum PDF ou foto de material foi versionado até hoje no repositório.
- CRM: `RequerAnalise(posicao, modeloNegocio, maiorDesafio, formulario *string)` em
  `src/domain/agendamento_regras.go:72`, chamada em `agendamento_job.go:447` e
  `agendamento_sem_horario.go:107`. Catálogo `formulario = {"analise"}` em `site_form.go:47`.
  Última migration: `0021_lead_formulario`, então `0022_lead_cargo` está livre.
- CRM: "Diagnóstico Operacional" aparece em `calendar.go:175` (convite), `agendamento_job.go:353-375`
  (e-mails com link, lembrete, sem horário, confirmação) e `email_cadastro.go:23-24` (padrão da Spec 024).
- Site: `agendador.js` expõe `iniciarAgendador({ alvo, token, embutido })`, sem callback depois de
  confirmar; a tela "confirmado" é interna (`desenharConfirmado`).
- Site: o fluxo `/link` com novas tentativas está em `js/obrigada-agendar.js` (90 linhas), preso à
  `obrigada.html`. A `/analise` manda para a `obrigada.html`; as páginas novas fazem tudo no próprio
  bloco do formulário.
- Site: **não existe hoje** evento Pixel `Schedule` nem GA4 `agendamento_confirmado`. As páginas de
  confirmação são as primeiras a dispará-los.
- Site: o `deploy.yml` sobe o `dist/` e invalida o cache, mas **não publica a CloudFront Function**.
  Isso é manual, por `scripts/setup-agent-discovery-aws.sh markdown-negotiation`, na máquina do Issei
  (`CICD_OIDC.md`). A rota `/programa-empresario` → `.html` já funciona sem mudar a função; só a
  negociação de Markdown precisa do `MARKDOWN_MAP` novo.
- Apps Script repassa o envio ao CRM "como chegou" (`sendToCrm`), então `cargo` chega ao CRM sem
  mudança no script; o script só precisa dos rótulos, da coluna e do `lead_formulario` (hoje
  `analise` ou `aplicacao`, linha 716).

---

## 2. Dependências CRM × site

| O site precisa de | Vem de | Sem isso |
|---|---|---|
| `formulario = "programa"` aceito e corte em "Até R$ 30 mil/mês" | Spec 033 R1/R2 | todo lead do Programa recebe agenda, inclusive abaixo de R$ 30 mil |
| 4 faixas novas de `tamanho_equipe` | Spec 033 R3 | campo nulo e em `rejected` |
| `formulario = "mentoria"`, coluna `cargo`, corte por renda acima de R$ 8 mil | Spec 034 R1–R3, migration 0022 | `cargo`/`formulario` em `rejected` e todo gerente vai para análise |
| Convite e e-mails "Diagnóstico de Gestão de Equipes" | Spec 034 R4 | mentoria recebe "Diagnóstico Operacional" |
| `/link` respondendo `{token}` ou `{em_analise: true}` | já existe (Spec 032) | — |
| Fixture do payload aceita pelo contrato `integracao-site.json` | F1 cria, F3/F4 copiam (§8, item 1) | testes de contrato sem âncora |

O CRM não depende de nada do site para ir ao ar.

---

## 3. O que as duas páginas compartilham

Construído uma vez em F3 (Programa) e reaproveitado em F4 (Mentoria):

| Peça | Onde | Observação |
|---|---|---|
| Wordmark "Talita Issei." e rodapé sem links | markup copiado (o site não tem includes de layout; `src/partials/` só se já servir) | ADR da marca; linha no `STYLE_GUIDE.md` |
| Logos (6 SVGs) | `src/assets/logos/` | a spec do Programa diz `src/assets/programa-empresario/`; a da Mentoria sugere `logos/`. Usar `src/assets/logos/` já em F3 e acertar a allowlist do Programa (§8, item 3) |
| Contador "0 de 6" com checkboxes e `aria-live` | JS da página | idêntico nas duas |
| Barra fixa no celular (`IntersectionObserver`) | JS da página | padrão da `diagnostico.html` |
| Formulário embutido: validação, máscara, e-mail, `event_id`, UTMs first/last touch, `fbc`/`fbp`, envio `no-cors` ao Apps Script | JS da página | mesmas regras da `/analise`; muda a lista de campos e o `formulario` |
| `/link` com novas tentativas e as duas telas (agenda × em análise, falha = em análise) | JS da página | lógica igual à `obrigada-agendar.js`, sem mexer nela |
| Opção `aoConfirmar` no `agendador.js` | `src/js/agendador.js` | única mudança em arquivo existente; opcional, as páginas atuais não passam nada |
| Página de confirmação com vídeo, dados por `sessionStorage` | `*-confirmado.html` | mesmo esqueleto, texto e vídeo por página |
| Head, JSON-LD, AEO na seção de dúvidas, companion `.md`, `llms.txt`, OG gerada | por página | exceção de posição do AEO registrada uma vez em `HARNESS_AEO.md` §B3 |
| Eventos (`form: programa|mentoria`), consentimento inline + `cookie-consent.js` | por página | renda e cargo nunca vão em parâmetro nem à Meta |

**Decisão pendente (card no thread):** se o JS comum (formulário, `/link`, telas, contador, barra
fixa) vira **um módulo só**, `src/js/pagina-oferta.js`, configurado por página, ou se cada página
tem o seu script (`programa-empresario.js`, `mentoria-gerentes.js`) com a lógica repetida. As
allowlists hoje só preveem a segunda forma.

---

## 4. Fatias e PRs

### F0 — Specs no repositório do site (docs)

- Commitar `pages/programa-empresario.md`, `pages/mentoria-gerentes.md`, os dois `design/*.md` e o ADR.
- Na mesma fatia, o que as specs mandam registrar fora delas: exceção de posição do AEO em
  `HARNESS_AEO.md` §B3 (as duas páginas) e a linha do ADR no `STYLE_GUIDE.md`.
- Mudar o status das specs de "Proposta" para "Aprovada" (as decisões D1–D8 e M1–M3 estão fechadas).
- **Não** commitar o material bruto (PDFs e fotos com espaço no nome): fica na pasta local e nos
  arquivos do projeto; só os assets otimizados entram, em F3/F4.
- Commit com `docs(...)`. PR só de docs.

### F1 — CRM: Spec 033 + Spec 034 (um PR)

Ordem dentro do PR (TDD, testes de tabela antes do código):

1. `specs/033-...md` e `specs/034-...md` copiados dos arquivos do projeto; linhas no mapa de
   `.claude/rules/domain.md`.
2. `RequerAnalise` passa a receber um struct `PerfilAnalise` (recomendação da 034 R3) com posição,
   modelo, desafio, formulário, faturamento e renda do gerente. Regras: `programa` decide só pelo
   faturamento; `mentoria` decide só pela renda; demais iguais. As duas chamadas leem
   `faixa_faturamento` e `faturamento_gerente` do lead.
3. Catálogo: `formulario += programa, mentoria`; `tamanho_equipe += faixasEquipePrograma`; `cargo`
   (só no caminho do gerente).
4. Migration `0022_lead_cargo` (up e down), leitura e escrita de `cargo` no Postgres, `PATCH` de dados.
5. `NomeProduto(formulario)`; convite com "·" para a mentoria; e-mails da mentoria com o padrão e o
   nome trocado, ignorando os textos editáveis da Spec 024; `timeCom` com as 4 faixas novas.
6. Front do CRM: "Formulário: Programa Empresário" / "Mentoria de Gestão", "Cargo" no bloco do
   gerente, selos "Programa" e "Mentoria" no Kanban, catálogo de cargo no "Editar dados".
7. MCP (`formulario`, `cargo`), importação da planilha (coluna "Cargo", rótulos), OpenAPI
   (`integracao-site.json` e `leads-e-paineis.json`, aditivos).
8. Fixtures de contrato: um payload do Programa e um da Mentoria, montados a partir das tabelas §4
   das specs do site (ver §8, item 1).

Commits terminam com a referência da spec (033 ou 034). Gate do CRM verde
(`npm run gate`, que inclui `migrate plan` e `rehearse` no PR). A migration é aditiva, então o
deploy não pede a aprovação de migration destrutiva (Spec 019).

### F2 — Apps Script

- `apps_script_atualizado.gs`: rótulo da coluna "Formulário" e do aviso por e-mail para `programa` e
  `mentoria`; coluna "Cargo" (conferir como o script garante o cabeçalho: a coluna "Formulário" é
  "sempre no fim", linha 117, e a nova não pode deslocar dados antigos); `lead_formulario` no CAPI
  com `programa`/`mentoria` (hoje cai em `aplicacao`). Renda e cargo não vão à Meta.
- Pode ir no PR de F0 ou em PR próprio. **Republicar o Web App é manual (Issei)**, depois de F1 no ar.

### F3 — Base comum + `/programa-empresario`

Antes de começar, na sessão local: `/design-sync` (regra 1 do `CLAUDE.md` do site).

1. Assets: FOTO 1 e FOTO 2 em AVIF/WebP/JPEG com `srcset` (`ASSETS_GUIDE.md`); 6 logos em
   `src/assets/logos/`; OG pelo `scripts/gen-og.mjs`.
2. `agendador.js`: opção `aoConfirmar`, com teste provando que as páginas atuais não mudam.
3. `src/programa-empresario.html`: seções 1–13 na ordem do §3 da spec, copy conferida caractere a
   caractere contra o `LAYOUT PÁG.pdf` e o `BRIEFING DEV.pdf`.
4. JS: contador, barra fixa, formulário, `/link` e telas (forma conforme a decisão do §3).
5. Head, JSON-LD, AEO, `public/programa-empresario.md`, `llms.txt`, `llms-full.txt`,
   `MARKDOWN_MAP` (arquivo; a publicação é F6).
6. `tests/programa-empresario.spec.js` (§10 da spec), payload comparado com a fixture de F1.
7. Comparação lado a lado com o PDF em 1440 px e 390 px e lista de divergências no PR (regra 4).

### F4 — `/mentoria-gerentes`

Empilhada no ramo de F3. Reaproveita tudo do §3; o que muda está na tabela "O que muda" do design
da Mentoria (hero escuro, faixa laranja, 5 cartões, dores em uma coluna com caixa fixa, botões com
texto diferente no celular por dois `<span>`). `tests/mentoria-gerentes.spec.js` (§10 da spec).

### F5 — Páginas de confirmação

Quando o vídeo e o texto chegarem: completar o §6 das duas specs (texto literal da Talita, hospedagem
do vídeo, S3 próprio ou YouTube `nocookie`, legenda), depois implementar
`programa-empresario-confirmado.html` e `mentoria-gerentes-confirmado.html` (`noindex`, fora do
sitemap, `Schedule` + `agendamento_confirmado` uma vez por sessão). Entra no PR de F3/F4 antes do
merge, porque o agendador das páginas navega para elas.

### F6 — CloudFront Function

Depois do deploy do site (os `.md` precisam estar no S3), o Issei roda na máquina dele
`./scripts/setup-agent-discovery-aws.sh markdown-negotiation`. O script testa 3 rotas antigas antes
de publicar; conferir à mão `/programa-empresario` e `/mentoria-gerentes` com
`Accept: text/markdown` depois. Browsers não dependem deste passo.

### F7 — Conferência em produção

Um lead de teste de cada lado do corte em cada página (4 no total), conferindo tela, e-mail, convite
("Diagnóstico Operacional - …" e "Diagnóstico de Gestão de Equipes · …"), selo no Kanban e aviso do
Apps Script. Apagados depois pela lixeira (Spec 018). Só com autorização do Issei, porque cria dado
em produção e manda e-mail e convite reais.

---

## 5. Testes e gates

| Fatia | Testes novos | Gate |
|---|---|---|
| F1 | tabela de `Normalize` (programa, mentoria, cargo com e sem posição de gerente, 4 faixas); tabela de `RequerAnalise` (critérios 033 §9.2 e 034 §9.2); `Link` e `CriarEEnviarLink` por faixa; convite; contrato com as fixtures; migration up/down; telas do detalhe e do Kanban | `npm run gate` do CRM + `pr-gate.yml` (inclui `migrate plan`/`rehearse`) |
| F2 | `testSendToCrm` e um envio de teste para a planilha depois de republicar (manual) | — |
| F3/F4 | `tests/programa-empresario.spec.js`, `tests/mentoria-gerentes.spec.js` (payload interceptado, nunca enviado à produção, ADR e2e); suítes por glob (`seo`, `aeo`, `a11y`, `smoketest`) pegam as páginas sozinhas; `tests/agendador*`, `obrigada`, `analise`, `home` passam sem edição; `viewer-request.spec.js` com as rotas novas | `npm run gate` do site (pelo subagente `gate-runner`, como manda o `AGENTS.md`) |
| F5 | página sem `sessionStorage` não quebra; evento uma vez por sessão; `noindex` e fora do sitemap | idem |
| Lançamento | Lighthouse mobile LCP < 2,5 s no build local (critério 6 das specs, medido à mão) | — |

---

## 6. Deploy

1. **CRM (F1):** Issei autoriza push e PR → `pr-gate.yml` → deploy de produção pela CI (migration
   0022 aplicada pelo deploy, Spec 019) → merge automático. Nada de `cdk deploy` local.
2. **Apps Script (F2):** Issei republica o Web App (nova versão da mesma implantação, para a
   `SCRIPT_URL` não mudar).
3. **Site (F0):** merge do PR de docs quando o Issei quiser.
4. **Site (F3–F5):** quando os bloqueios do §7 fecharem, Issei autoriza o merge → `deploy.yml`
   (gate → S3 → invalidação). Nesse momento as páginas estão no ar e no sitemap.
5. **CloudFront (F6):** Issei roda o script na máquina dele.
6. **F7** com autorização.

---

## 7. Bloqueios (todos com a Talita, salvo indicação)

| Bloqueio | Trava | Página |
|---|---|---|
| Vídeo(s) de boas-vindas e texto das páginas de confirmação; é o mesmo vídeo nas duas? | F5, e com ela o merge de F3/F4 | as duas |
| SVGs dos 6 logos e permissão de uso das marcas | merge de F3/F4 (a seção pode ser montada antes) | as duas |
| Fotos em alta resolução (`IMG_2384.jpg`/`IMG_2542.jpg` = FOTO 1/2 do Programa?) | qualidade das imagens, LCP | Programa |
| Title até 60 caracteres e posição do campo de e-mail | merge | as duas |
| "Em síntese" escrito por ela (opcional) | nada; o texto montado vale até lá | as duas |
| HTML dos protótipos (`artifact` dela) exportado para a pasta (opcional) | nada; o markup sai do PDF | as duas |
| `duracao_min` do agendamento = 45 em produção (as páginas prometem 45 minutos) | F7 (Issei confere) | as duas |

O CRM (F1), o Apps Script (F2) e o desenvolvimento de F3/F4 não esperam nenhum desses itens.

---

## 8. Conflitos e ajustes encontrados ao planejar

1. **Fixture circular.** As Specs 033 §9.5 e 034 §9.6 dizem que a fixture do contrato é "copiada de
   `tests/<página>.spec.js` do site", mas o CRM vai primeiro e esse teste ainda não existe. Ajuste
   proposto: a fixture nasce em F1, escrita a partir das tabelas §4 das specs do site, e os testes
   do site comparam o payload interceptado com uma cópia dela. Mesmo efeito (os dois lados presos ao
   mesmo JSON), só troca quem escreve primeiro. Corrigir a frase nas duas specs do CRM em F1.
2. **Módulo comum de JS** fora das allowlists (decisão no card).
3. **Pasta dos logos.** Programa diz `src/assets/programa-empresario/`, Mentoria diz
   `src/assets/logos/`. Usar `src/assets/logos/` desde F3 e acertar a allowlist do Programa em F0.
4. **Evento `Schedule` é novo.** Nenhuma página dispara `Schedule` hoje. Pela regra do Issei para
   trabalho com a Meta, revisar `developers.facebook.com/devpolicy` e `/terms` antes de F5 e
   registrar a revisão no PR.
5. **`/design-sync`** é obrigatório na sessão local antes de gerar HTML de produção (regra 1 do
   `CLAUDE.md` do site). Entra no prompt da sessão Remote Control.
6. **Coluna "Cargo" no Apps Script** precisa respeitar a regra de cabeçalho existente ("Formulário"
   sempre no fim). Detalhe de implementação, não decisão; conferir em F2.

---

## 9. Prompts para as sessões Remote Control (quando o Issei liberar cada fatia)

**F1, pasta `D:\projetos\boutiqueempresarial-crm`:**
> Implemente as Specs 033 e 034 (copie-as de `/mnt/project-files/.../crm/specs/` para `specs/`)
> seguindo o §4 F1 de `/mnt/project-files/desenvolvimento-paginas/plano-desenvolvimento.md`, em TDD, dentro das allowlists. Fixture de contrato conforme §8 item 1. Gate verde; não faça
> push nem PR sem o ok do Issei. Ao fim, liste arquivos e divergências.

**F3, pasta `D:\projetos\boutiqueempresarial-site`:**
> Rode `/design-sync`. Implemente `docs/specs/pages/programa-empresario.md` e
> `design/programa-empresario.md` traduzindo os primitivos do design-system para HTML/Tailwind
> estático em `src/`, sem React, com os tokens de `src/style.css` e os padrões de `analise.html`,
> `diagnostico.html` e `obrigada.html`. Copy literal do PDF. Siga o §4 F3 do plano
> (`/mnt/project-files/desenvolvimento-paginas/plano-desenvolvimento.md`). Gate verde pelo
> `gate-runner`; sem push nem PR sem o ok do Issei. Ao fim, liste arquivos alterados e divergências
> entre spec e implementação, com justificativa.

**F4:** o mesmo, com `mentoria-gerentes.md`, no ramo de F3.

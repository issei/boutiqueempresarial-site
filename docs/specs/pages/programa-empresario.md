# Página — `programa-empresario.html` (captação do programa de acompanhamento)

**Status:** Aprovada (2026-12-06; decisões fechadas, implementação no PR das páginas). Decisões D1–D8 tomadas pelo Issei em 2026-12-06 (plano em
`/mnt/project-files/programa-empresario/plano-spec-programa-empresario.md`). **Não vai ao ar** antes
das pendências do §9 e da Spec 033 do CRM (§8).
**Fonte:** `docs/specs/pages/programa empresario/` — `BRIEFING DEV.pdf` (fluxo, formulário, telas
pós-envio, FAQ, botões) e `LAYOUT PÁG.pdf` (layout aprovado, uma página longa, só imagem). Onde os
dois divergem, vale o briefing (decisão do Issei, D8).
**Design:** [`../design/programa-empresario.md`](../design/programa-empresario.md).
**Marca:** [`../adr-marca-talita-issei-programa.md`](../adr-marca-talita-issei-programa.md).
**CRM:** Spec 033 (`specs/033-pagina-programa-empresario.md` no repositório do CRM).

## 1. Informações básicas

| Campo | Valor |
| :-- | :-- |
| Arquivo | `src/programa-empresario.html` |
| URL | `boutiqueempresarial.com.br/programa-empresario` (D6) — o CloudFront já serve `/x` como `/x.html` |
| Indexável | **Sim** (D6): `index, follow, max-image-preview:large, max-snippet:-1`; entra no sitemap |
| Title | `A sua empresa funcionando sem depender de você \| Boutique Empresarial` — **69 caracteres, acima do limite de 60** (§B1). Proposta literal: `Sem depender de você para tudo \| Boutique Empresarial` (53). Confirmar com a Talita (§9) |
| Description | literal do hero: "Seis meses para você parar de conferir tudo o que sai, conseguir se ausentar sem levar o notebook e crescer sabendo que o time dá conta de entregar." (148 caracteres) |
| Página de confirmação | `src/programa-empresario-confirmado.html`, **`noindex`** (§6) |

## 2. Copy

**Literal**, do layout e do briefing. Nenhuma palavra acrescentada, removida ou trocada
(`copy-literal`, regra do Issei de 2026-10-25). As únicas exceções aprovadas:

- campo **"Seu e-mail"** no formulário (D1; rótulo segue o padrão da `/analise`);
- a palavra "LGPD" da frase sob o botão vira link para `/privacidade` (D7);
- o que o contrato técnico exige e não é copy: skip link, `alt` das fotos, `<h2>` só para leitor de
  tela onde a seção não tem título visível, rótulos ARIA.

Textos de botão (briefing §5, todos rolam até `#comecar`):

| Lugar | Texto |
| :-- | :-- |
| Topo (menu) e barra fixa do celular | Quero começar |
| Hero | Quero a minha empresa sem depender de mim |
| Depois da lista de dores | Quero parar de ser o ponto por onde tudo passa |
| Depois de "Como funciona" | Quero o meu time resolvendo sem mim |
| Fechamento | **Quero começar o acompanhamento** (D8: briefing vence o PDF) |

O valor de corte (R$ 30 mil) não aparece em nenhum texto.

## 3. Estrutura (ordem do layout)

Transcrição de trabalho do `LAYOUT PÁG.pdf`. Conferir caractere a caractere contra o PDF na
implementação; o PDF vence esta tabela.

| # | Seção (id) | Fundo | Conteúdo |
| :-- | :-- | :-- | :-- |
| 1 | Topo | creme | wordmark "Talita Issei." (Playfair, ponto em laranja) à esquerda, sem link de saída; botão "Quero começar" |
| 2 | Hero | creme | eyebrow "Para empresas de 3 a 20 funcionários"; H1 "A sua empresa funcionando *sem depender de você para tudo.*" (itálico laranja); subtítulo (= description); botão; microtexto "O primeiro passo é uma conversa de 45 minutos em que eu analiso a sua empresa."; foto na mesa à direita (FOTO 1) |
| 3 | Logos | branco | rótulo "Trajetória construída em multinacionais e grandes clientes"; KPMG, Randstad, PageGroup, Itaú, Accenture, Vivo. O grupo não publica mais um SVG com o nome "PageGroup": o site de investidores usa só a marca "Michael Page", e é ela que está na faixa (`alt="Michael Page"`). Trocar o arquivo se a Talita tiver o "PageGroup" oficial (§9) |
| 4 | `#para-quem` | creme | eyebrow "Para quem é"; H2 "Para quem é o programa"; apoio "Para empresas de 3 a 20 funcionários que cresceram em volume, mas continuam dependendo dos sócios para quase tudo funcionar."; cartão claro "É para você se" (5 itens com check, trechos em negrito) e cartão escuro "Não é para você se" (3 itens com ×) |
| 5 | `#dores` | bege | eyebrow "O que trava hoje"; H2 "Talvez você se reconheça"; apoio "Marque o que se parece com a sua semana."; 6 itens marcáveis (grade 2×3); caixa com contador "**0** de 6", texto "Cada frase marcada é um lugar onde você paga o time e ainda faz parte do trabalho junto. Mais seis meses assim é contratar mais gente e continuar sendo o ponto por onde tudo passa." e botão escuro |
| 6 | `#seis-meses` | creme claro | eyebrow "Onde você chega"; H2 "Daqui a *seis meses.*"; apoio "O que muda na sua semana quando a empresa deixa de depender de você para tudo."; cartão "Hoje" (3 frases) → seta → cartão escuro "Daqui a seis meses" (3 frases, Playfair) |
| 7 | `#talita` | creme | eyebrow "Quem conduz o programa"; H2 "Eu sou a *Talita Issei.*"; "Consultora de processos, indicadores e liderança"; parágrafo; números "15+ anos de carreira em multinacionais", "8+ anos liderando equipes e projetos", "5+ anos como consultora e mentora"; retrato (FOTO 2) |
| 8 | `#metodo` | escuro | eyebrow "O método"; H2 "Três pilares em seis meses"; linha do tempo "Primeiros 30 dias / 30 a 90 dias / 90 a 180 dias"; 3 cartões "Pilar 1 Menos retrabalho", "Pilar 2 Menos dependência", "Pilar 3 Mais controle" (frase em itálico + texto) |
| 9 | `#como-funciona` | bege | eyebrow "Como funciona"; H2 "Como funciona o acompanhamento"; 4 cartões com ícone: "Diagnóstico com sócios e time", "Sessões com os sócios", "Acompanhamento semanal", "Validação de cada etapa"; frase em itálico "O seu time constrói, e eu direciono e valido cada passo."; botão |
| 10 | `#comecar` | creme | eyebrow "Como entrar no programa"; H2 "Antes de começar, *eu analiso a sua empresa*"; selos "45 minutos · Online · Com a Talita · Sem custo"; 3 passos numerados; formulário (§4) |
| 11 | `#duvidas` | creme claro | eyebrow "Dúvidas"; H2 "Perguntas frequentes"; 6 perguntas (`<details>`, todas fechadas), respostas do briefing §4 |
| 12 | Fechamento | escuro | eyebrow "Próximo passo"; H2 "O primeiro passo para a sua empresa *deixar de depender de você.*"; "Em uma conversa individual, eu analiso onde a sua empresa depende de você hoje e se o acompanhamento faz sentido para o seu momento."; botão "Quero começar o acompanhamento"; "O primeiro passo é uma conversa de 45 minutos, online, com a Talita." |
| 13 | Rodapé | escuro | "Talita Issei", "Consultora de processos, indicadores e liderança", "© 2026 Talita Issei · Programa Boutique Empresarial". **Sem links** (D7) |

Barra fixa no celular com "Quero começar": aparece quando o hero sai da tela
(`IntersectionObserver`, mesmo padrão da `diagnostico.html`) e some quando `#comecar` está visível.

### 3.1 Bloco AEO (§B3) e posição

A página tem FAQ próprio (seção 11). O bloco AEO **é essa seção**: recebe os marcadores
`<!-- AEO-BODY:START -->`/`END`, um `.aeo-tldr` e as 6 perguntas em `.aeo-faq`. O `.aeo-tldr` é
montado **só com frases literais** da página (regra da copy literal):

> Para empresas de 3 a 20 funcionários que cresceram em volume, mas continuam dependendo dos sócios
> para quase tudo funcionar. Seis meses para você parar de conferir tudo o que sai, conseguir se
> ausentar sem levar o notebook e crescer sabendo que o time dá conta de entregar. O primeiro passo
> é uma conversa de 45 minutos em que eu analiso a sua empresa.

Ele fica visível no topo da seção de dúvidas, em corpo Inter, sem rótulo novo (o eyebrow "Dúvidas"
e o H2 já existem). Divergência com §B3: o bloco não fica "imediatamente antes do `<footer>`",
porque o fechamento (seção 12) vem depois. `tests/aeo.spec.js` não cobra a posição (só os marcadores
e a visibilidade do `.aeo-tldr`); registrar a exceção em `HARNESS_AEO.md` §B3 junto com esta página.
Se a Talita preferir um "Em síntese" escrito por ela, ele substitui o texto acima (§9).

## 4. Formulário (`#comecar`)

Um formulário, envio único, sem pré-captura (`parcial` nunca é enviado).

| Ordem | Campo (rótulo literal) | `name` / payload | Tipo | Obrigatório | Opções |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 1 | Seu nome | `nome_completo` | texto | sim | |
| 2 | Celular com DDD | `whatsapp` | `tel`, placeholder "(11) 90000-0000", máscara da `/analise` | sim | |
| 3 | Seu e-mail (D1) | `email` | `email`, validação da `/analise` | sim | |
| 4 | Faturamento médio mensal | `faturamento_mensal` | `<select>` começando em "Selecione" | sim | Até R$ 30 mil/mês · R$ 30 mil a R$ 100 mil/mês · R$ 100 mil a R$ 300 mil/mês · Acima de R$ 300 mil/mês |
| 5 | Tamanho do time | `tamanho_equipe` | `<select>` | sim | Menos de 3 funcionários · 3 a 10 funcionários · 11 a 20 funcionários · Mais de 20 funcionários (D3) |
| 6 | Segmento da empresa | `modelo_negocio` | `<select>` | sim | Agência / Assessoria · Consultoria / Mentoria · Prestação de Serviços B2B · Prestação de Serviços B2C · Outro |
| 7 | O que mais te incomoda hoje na gestão do seu time? (opcional) | `maior_problema_gestao` = `"Outro"` + `maior_problema_gestao_outro` = texto; **vazio → os dois vazios** | `<textarea>`, placeholder "Ex.: tudo passa por mim antes de ir para o cliente..." | não | |

- **Grade:** nome e celular lado a lado; e-mail em linha inteira (D1; o layout não tem lugar para
  ele: proposta de posição, confirmar com a Talita); faturamento e tamanho do time lado a lado;
  segmento e a pergunta aberta em linha inteira. Uma coluna abaixo de 640 px.
- **Botão:** "Enviar respostas". **Abaixo:** "Seus dados são usados só para entrar em contato sobre o
  programa, conforme a [LGPD](/privacidade). Nada de spam." (link em nova aba, D7).
- **Erros:** por campo, `aria-describedby`, foco no primeiro inválido; mensagens iguais às da
  `/analise`.
- **Payload:** o da `/analise` (contrato da Spec 006 do CRM: `event_id`, UTMs first/last touch,
  `fbc`/`fbp`, `landing_page`, `page_url`, `referrer`, `submitted_at`), com
  **`formulario: "programa"`**, `posicao` vazia, campos do gerente vazios. Mesmo Apps Script
  (`SCRIPT_URL`), mesmo `fetch` `no-cors`.

## 5. Depois do envio (briefing §1 e §3)

O formulário **dá lugar**, no mesmo bloco, a uma das duas telas. Quem decide é o CRM (D2): o site
não lê o faturamento para escolher a tela.

1. Envio ao Apps Script (como hoje). Em seguida, o mesmo fluxo de `js/obrigada-agendar.js`:
   `POST {API_BASE}/link` com o `event_id`, com as novas tentativas e o "carregando" de hoje
   (`aria-busy`), até o lead existir no CRM.
2. Resposta `{token}` → tela **"A sua empresa tem o perfil que o programa atende"** + "Escolha o
   horário da nossa conversa, [primeiro nome]. São 45 minutos, online e sem custo, em que eu analiso
   a sua operação e mostro o que precisa ser ajustado primeiro." + o seletor de horários
   (`js/agendador.js`, montado no lugar do formulário, com `agendador.css`).
3. Resposta `{em_analise: true}` → tela **"Recebemos as suas respostas"** + "Obrigada pelo
   interesse, [primeiro nome]. Vou analisar o momento da sua empresa com atenção e, se o perfil for
   aprovado, entro em contato pelo WhatsApp." Sem agenda.
4. Falha (CRM fora, 409 com agendamento desligado, tempo esgotado): tela do item 3. É a promessa
   mais conservadora e a Talita vê o lead no CRM de qualquer jeito.
5. `[primeiro nome]` = primeira palavra de `nome_completo` digitado (como a obrigada faz hoje).
6. O foco vai para o título da tela nova (`tabindex="-1"`), e a região é anunciada (`aria-live`).

Após **"Confirmar horário"** no agendador: navegação para `/programa-empresario-confirmado`
(§6). O `agendador.js` ganha uma opção `aoConfirmar` (callback) que só esta página usa; nas
outras (`/agendar`, `obrigada.html`) o comportamento não muda. Primeiro nome, data, horário e link
do Meet vão por `sessionStorage` (`be_programa_confirmado`), nunca pela URL.

## 6. Página de confirmação (`programa-empresario-confirmado.html`) — **bloqueada**

Decisão D5: página nova, com o vídeo de boas-vindas da Talita (o único vídeo do funil). **O briefing
não traz o texto dela**, e o vídeo não foi entregue: a página só é especificada por completo quando
os dois chegarem (§9). O que já vale:

- `noindex, follow`; sem canonical/OG/JSON-LD/AEO (isenções de §B1/§B3 para `noindex`); fora do
  sitemap e do `llms.txt`.
- Mostra os dados de `be_programa_confirmado` (data, horário, link do Meet). Sem esses dados
  (acesso direto), mostra só o vídeo e o texto, sem quebrar.
- Vídeo: sem autoplay com som; legenda (`<track>`) obrigatória para a11y; hospedagem e formato
  pelo `ASSETS_GUIDE.md` (decidir quando o arquivo existir: S3 próprio x YouTube `nocookie`).
- Pixel `Schedule` e GA4 `agendamento_confirmado` disparam **aqui** (uma vez por sessão), não no
  agendador.
- Quem agenda pelo link do e-mail (`/agendar`, inclusive leads liberados depois da análise) vê a
  tela "confirmado" de hoje, sem vídeo. Aceito nesta entrega.

## 7. Contrato (`HARNESS_AEO.md`), rastreamento e assets

- **Head (§B1):** title/description do §1, canonical `https://boutiqueempresarial.com.br/programa-empresario`,
  OG/Twitter com imagem 1200×630 nova (`public/og-programa-empresario.jpg`, gerada por
  `scripts/gen-og.mjs` a partir do hero). `og:site_name` = "Boutique Empresarial".
- **JSON-LD (§B2):** nós persistentes + `WebPage` + `FAQPage` (as 6 perguntas, texto idêntico ao
  visível) + `SpeakableSpecification` (`.aeo-tldr`) + `BreadcrumbList` (Início → Programa
  Empresário). `dateModified` com `-03:00`.
- **Companion (§B4):** `public/programa-empresario.md` (título, resumo = `.aeo-tldr`, FAQ, CTA para a
  URL da página); `<link rel="alternate" type="text/markdown">`; rotas `/programa-empresario` e
  `/programa-empresario.html` no `MARKDOWN_MAP` de `infra/cloudfront-functions/viewer-request.js`
  (**deploy de infraestrutura**, `CICD_OIDC.md`). Linha em `public/llms.txt` e `llms-full.txt`.
- **Vocabulário (§B6):** sem verbos proibidos (conferido no briefing e no layout: nenhum). O nome do
  produto na página é "programa"/"acompanhamento"; "Diagnóstico Operacional" só aparece no convite
  (CRM, inalterado, D8).
- **Consentimento:** bloco inline antes do Pixel e do `gtag.js` + `js/cookie-consent.js`
  (`SEO_ANALYTICS.md` §3).
- **Eventos:** os mesmos da `/analise` (`design/formulario-tracking-funil.md`), com
  `form: "programa"`: início de preenchimento, erro, envio (`generate_lead` / Pixel `Lead` com o
  `event_id` do CAPI), tela exibida (`programa_agenda` ou `programa_em_analise`). Nenhum dado pessoal
  em parâmetro.
- **JS da página (mínimo):** contador "0 de 6" (checkboxes reais com `<label>`; o número fica num
  `aria-live="polite"`), barra fixa, envio/validação do formulário, montagem do agendador. FAQ e
  rolagem dos CTAs (`href="#comecar"` + `scroll-behavior: smooth`, respeitando
  `prefers-reduced-motion`) sem JS.
- **Assets:** FOTO 1 (hero) e FOTO 2 (retrato) em AVIF/WebP/JPEG com `srcset`, `width`/`height`
  explícitos, hero com `fetchpriority="high"`, retrato `loading="lazy"`; logos em SVG monocromático
  ou nas cores do layout, com `alt` = nome da empresa. Fonte: `src/assets/programa-empresario/`.
- **Estilo:** tokens da paleta v4 (`--bg-color`, `--sand`, `--ink`, `--card`, `--card-2`,
  `--accent-color` no botão e no itálico dos títulos grandes, `--accent-text` em eyebrows sobre
  claro, `--accent-light` sobre escuro). Playfair nos títulos, Inter no corpo. Nenhum token novo.

## 8. Dependências fora do site

| O quê | Onde | Ordem |
| :-- | :-- | :-- |
| `formulario = "programa"`, corte por faturamento, faixas novas de time, rótulo no CRM | Spec 033 do CRM | **1º** — antes do site; sem ela, todo lead do programa recebe agenda, inclusive "Até R$ 30 mil", e o `tamanho_equipe` volta em `rejected` |
| Apps Script: rótulo "Programa Empresário" na coluna "Formulário" e no aviso por e-mail (o aviso mostra o faturamento, como hoje; quem decide análise é o CRM), e `custom_data.lead_formulario = "programa"` no CAPI | `apps_script_atualizado.gs` — **republicar o Web App é manual (Issei)** | 2º |
| `MARKDOWN_MAP` | CloudFront Function | com o site |
| Lembretes no WhatsApp (véspera e dia) | **manual pela Talita** (D4); spec própria depois | — |

## 9. Pendências (bloqueiam o ar)

1. Vídeo de boas-vindas da Talita e o **texto da página de confirmação** (D5).
2. ~~SVGs dos 6 logos e permissão de uso.~~ **Resolvido em 2026-12-07:** o Issei pediu a faixa "conforme layout" (vale como ok de uso das marcas) e autorizou baixar os SVGs. Estão em `src/assets/logos/` (KPMG, Randstad, Itaú, Accenture e Vivo do Wikimedia Commons; o da Page é o do site do grupo, ver §3), nas cores originais como no layout.
3. Confirmar que `FOTO 1.jpg`/`FOTO 2.jpg` são `IMG_2384.jpg`/`IMG_2542.jpg` em alta resolução
   (o briefing pede os originais).
4. Title dentro de 60 caracteres (§1) e posição do campo de e-mail (§4): ok da Talita.
5. Opcional: "Em síntese" escrito pela Talita no lugar do texto montado (§3.1).
6. O protótipo HTML citado no briefing (`claude.ai/artifact/HSmWtwWS9CY7gCBA9xqqg3`) não abriu fora
   da conta da Talita. Se ela exportar o HTML para esta pasta, ele vira a base do markup; senão, o
   markup sai do PDF.

## 10. Testes

- `tests/programa-empresario.spec.js`:
  - textos-chave e os 5 rótulos de botão do §2; todos os CTAs apontam para `#comecar`;
  - contador: marcar 3 itens mostra "3 de 6"; desmarcar volta;
  - formulário: erros por campo (vazios, e-mail e celular inválidos), opcional pode ficar vazio;
  - payload interceptado (ADR `adr-e2e-nao-enviar-formulario-para-producao.md`): `formulario:
    "programa"`, os 7 campos, faixas literais, pergunta vazia → `maior_problema_gestao` vazio,
    preenchida → `"Outro"` + texto, UTMs;
  - `/link` mockado: `{token}` → título "A sua empresa tem o perfil…" + agendador montado;
    `{em_analise:true}` → "Recebemos as suas respostas" sem agendador; erro → tela de análise;
  - nenhum texto da página contém "30 mil" fora das opções do `<select>`;
  - rodapé sem `<a>`; "LGPD" leva a `/privacidade`;
  - 390 px sem scroll horizontal; barra fixa aparece depois do hero.
- `tests/agendador*.spec.js` existentes passam sem mudança (prova de que `aoConfirmar` é opcional).
- Suítes por glob (`seo`, `aeo`, `a11y`, `smoketest`) pegam a página e a confirmação sozinhas.

## 11. Critérios de aceite (reprováveis)

1. `npm run gate` verde.
2. `/programa-empresario` 200, indexável, no `sitemap.xml`; `/programa-empresario-confirmado` 200,
   `noindex`, fora do sitemap.
3. Payload com `formulario: "programa"` e as faixas de §4 aceito pelo contrato
   `integracao-site.json` do CRM com a Spec 033 (fixture copiada deste teste).
4. Zero `<a>` no rodapé; zero links de saída na página além de `/privacidade`.
5. Nenhuma página existente muda de comportamento (`home`, `analise`, `obrigada`, `agendar`:
   testes atuais passam sem edição).
6. Lighthouse mobile da página: LCP < 2,5 s no build local (foto do hero otimizada).

## Allowlist de implementação

- Paths: `src/programa-empresario.html`, `src/programa-empresario-confirmado.html`,
  `src/assets/programa-empresario/`, `src/assets/logos/` (pasta comum com a Mentoria, plano §8 item 3),
  `src/js/agendador.js` (só a opção `aoConfirmar`), `src/js/pagina-oferta.js` (módulo comum às duas
  páginas de oferta, decisão do Issei em 2026-12-06), `tests/fixtures/site/` (cópia das fixtures do CRM), `public/programa-empresario.md`,
  `public/og-programa-empresario.jpg`, `public/llms.txt`, `public/llms-full.txt`,
  `infra/cloudfront-functions/viewer-request.js` (só o `MARKDOWN_MAP`), `apps_script_atualizado.gs`,
  `tests/programa-empresario.spec.js`, `docs/specs/`
- Efeitos proibidos: push, PR e deploy sem decisão do Issei; publicar o Web App do Apps Script;
  envio real de formulário em teste; mudar páginas existentes além do `agendador.js`.

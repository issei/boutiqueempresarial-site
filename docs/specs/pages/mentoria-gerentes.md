# Página — `mentoria-gerentes.html` (captação da Mentoria de Gestão Executiva)

**Status:** Aprovada (2026-12-06; decisões fechadas, implementação no PR das páginas). Decisões M1–M3 tomadas pelo Issei em 2026-12-06; as decisões D1–D8 da
página do Programa Empresário valem aqui onde o plano diz (plano em
`/mnt/project-files/mentoria-gerente/plano-spec-mentoria-gerente.md`). **Não vai ao ar** antes das
pendências do §9 e da Spec 034 do CRM (§8).
**Fonte:** `docs/specs/pages/mentoria gerente/` — `BRIEFING DEV.pdf` (fluxo, formulário, telas
pós-envio, FAQ, botões), `COPY DA PÁG.pdf` (texto de todas as seções) e `LAYOUT PÁG.pdf` (layout
aprovado, uma página longa, só imagem). Onde divergem, vale o briefing (D8a do Programa).
**Design:** [`../design/mentoria-gerentes.md`](../design/mentoria-gerentes.md).
**Marca:** [`../adr-marca-talita-issei-programa.md`](../adr-marca-talita-issei-programa.md) (revisto para
as duas páginas).
**Gêmea:** [`programa-empresario.md`](programa-empresario.md). O que não está escrito aqui segue a
spec do Programa (mesmo padrão de formulário, agendador, AEO, consentimento, eventos).
**CRM:** Spec 034 (`specs/034-pagina-mentoria-gerentes.md` no repositório do CRM).

## 1. Informações básicas

| Campo | Valor |
| :-- | :-- |
| Arquivo | `src/mentoria-gerentes.html` |
| URL | `boutiqueempresarial.com.br/mentoria-gerentes` (M3) |
| Indexável | **Sim** (D6 do Programa): `index, follow, max-image-preview:large, max-snippet:-1`; entra no sitemap |
| Title | `Gerencie a sua área com segurança \| Boutique Empresarial` (56 caracteres; trecho literal do H1). Confirmar com a Talita (§9) |
| Description | literal do subtítulo: "Seis meses de acompanhamento individual para ter um time que entrega no padrão que você espera e números que mostram o valor do seu trabalho." (143 caracteres) |
| Página de confirmação | `src/mentoria-gerentes-confirmado.html`, **`noindex`** (§6) |

## 2. Copy

**Literal**, da copy e do briefing. Nenhuma palavra acrescentada, removida ou trocada (regra da
copy literal, Issei 2026-10-25). Exceções aprovadas:

- campo **"Seu e-mail"** no formulário (D1 do Programa);
- a palavra "LGPD" da frase sob o botão vira link para `/privacidade` (D7b);
- o que o contrato técnico exige e não é copy: skip link, `alt` das fotos, `<h2>` só para leitor de
  tela onde a seção não tem título visível, rótulos ARIA;
- as opções de renda mostram o texto do briefing e enviam o `value` do catálogo do CRM (§4).

Fora da página (vêm do protótipo, não são copy): a linha "Simulação: …" sob o botão.

Textos de botão (briefing §5, todos rolam até `#aplicacao`):

| Lugar | Texto |
| :-- | :-- |
| Topo (menu) | Quero esse acompanhamento |
| Hero | Quero ter meus resultados reconhecidos (no celular: **Quero esse acompanhamento**) |
| Depois da lista de dores | Quero gerenciar com segurança |
| Depois de "Como funciona" | Quero esse acompanhamento |
| Fechamento | Quero ter meus resultados reconhecidos (no celular: **Quero esse acompanhamento**) |
| Barra fixa do celular | Quero esse acompanhamento |

A troca de texto no celular é feita com dois `<span>` (`sm:hidden` / `hidden sm:inline`), sem JS; o
nome acessível do link acompanha o texto visível. O valor de corte (R$ 8 mil) não aparece em nenhum
texto.

## 3. Estrutura (ordem do layout)

Transcrição de trabalho do `LAYOUT PÁG.pdf` e da `COPY DA PÁG.pdf`. Conferir caractere a caractere
contra os PDFs na implementação; os PDFs vencem esta tabela.

| # | Seção (id) | Fundo | Conteúdo |
| :-- | :-- | :-- | :-- |
| 1 | Topo | escuro | wordmark "Talita Issei." (Playfair, ponto em laranja), sem link; botão "Quero esse acompanhamento" |
| 2 | Hero | escuro | eyebrow "Mentoria individual para gerentes e líderes"; H1 "Gerencie a sua área com segurança e tenha os seus resultados *reconhecidos pela diretoria.*" (itálico laranja); subtítulo (= description); botão; microtexto "Responda a aplicação em 2 minutos. Com o perfil aprovado, você ganha uma conversa de 45 minutos comigo, sem custo, em que eu analiso a sua situação e digo o que precisa ajustar."; foto em pé à direita (FOTO 1) com moldura laranja deslocada |
| 3 | Logos | branco | rótulo "Trajetória construída em multinacionais e grandes clientes"; KPMG, Randstad, PageGroup, Itaú, Accenture, Vivo. O grupo não publica mais um SVG com o nome "PageGroup": o site de investidores usa só a marca "Michael Page", e é ela que está na faixa (`alt="Michael Page"`). Trocar o arquivo se a Talita tiver o "PageGroup" oficial (mesmos SVGs do Programa, §9) |
| 4 | Faixa | laranja | "Segurança + Autonomia + Reconhecimento" (caixa alta espaçada no layout; o texto do HTML fica em caixa normal e o CSS aplica `uppercase`) |
| 5 | `#para-quem` | creme | eyebrow "Para quem é"; H2 "Para quem é a mentoria"; 5 cartões com ícone (trechos em negrito como no layout): "Gerentes, coordenadores e líderes, **CLT ou PJ**, com uma equipe sob a sua gestão" · "Com **anos de experiência** em gestão ou recém-chegados ao cargo" · "Que precisam **apresentar os resultados** da área com frequência" · "Que querem **crescer na carreira** e ser reconhecidos pelo que entregam" · "Que já fizeram cursos de gestão e querem um **acompanhamento feito para a realidade** da própria área"; 6º cartão, escuro: "Não é para você se" com 3 itens × (copy §8) |
| 6 | `#dores` | bege | eyebrow "O que trava hoje"; H2 "Talvez você se reconheça em algum destes pontos"; apoio "Marque o que se parece com a sua semana."; 6 itens marcáveis em uma coluna (copy §3); caixa escura com contador "**0** de 6", texto "Esses pontos têm solução quando a sua gestão ganha estrutura: método, rotina e números." e botão laranja |
| 7 | `#talita` | creme | retrato sentada com notebook (FOTO 2) à esquerda; eyebrow "Quem conduz a mentoria"; H2 "Eu sou a *Talita Issei.*"; "Consultora de gestão e mentora de lideranças"; 2 parágrafos (copy §4); números "15+ anos de carreira em multinacionais", "8+ anos liderando equipes e projetos", "5+ anos como consultora e mentora" |
| 8 | `#metodo` | escuro | eyebrow "O método"; H2 "Três pilares em seis meses"; 3 cartões com selo de prazo "Primeiros 30 dias / 30 a 90 dias / 90 a 180 dias", título "Segurança / Autonomia / Reconhecimento", frase em itálico e texto (copy §5) |
| 9 | `#como-funciona` | bege | eyebrow "Como funciona"; H2 "Como funciona a mentoria"; 4 cartões numerados 01–04 (título + texto, copy §6 partida no ":" e no primeiro trecho, como no layout); faixa escura "Você aplica na sua área, e eu direciono e valido cada passo." + botão |
| 10 | `#aplicacao` | creme | eyebrow "Aplicação"; H2 "Como entrar na mentoria"; selos "Aplicação individual · Análise da Talita · Conversa online"; 3 passos numerados (copy §7, trecho inicial em negrito); formulário (§4) |
| 11 | `#duvidas` | creme claro | eyebrow "Dúvidas"; H2 "Perguntas frequentes"; 6 perguntas (`<details>`, todas fechadas), respostas do briefing §4 |
| 12 | Fechamento | escuro | eyebrow "Próximo passo"; H2 "A sua gestão *merece ser vista.*"; "Responda a aplicação. Com o perfil aprovado, conversamos por 45 minutos: eu analiso a sua situação e digo o que precisa ajustar na sua gestão."; botão; "Aplicação individual · Análise da Talita Issei" |
| 13 | Rodapé | escuro | "Talita Issei", "Consultora de gestão e mentora de lideranças", "© 2026 Talita Issei · Mentoria de Gestão Executiva" e "Sessões individuais e online". **Sem links** (D7b) |

Barra fixa no celular: aparece quando o hero sai da tela (`IntersectionObserver`, padrão da
`diagnostico.html`) e some quando `#aplicacao` está visível.

Os títulos do layout diferem da copy em dois pontos: "Eu sou a Talita Issei." (copy: "Quem conduz a
mentoria", que no layout virou eyebrow) e "Três pilares em seis meses" (copy: "O método: três
pilares em seis meses", partido em eyebrow + H2). Vale o layout aprovado, que usa só palavras da copy.
Terceira diferença: o terceiro número da Talita é "5+ anos como consultora e mentora" no layout e
"5+ anos como consultora de gestão e mentora" na copy; vale o layout (o mesmo texto do Programa), salvo
aviso da Talita (§9).

### 3.1 Bloco AEO (§B3)

Mesmo arranjo do Programa (§3.1 dele): o bloco AEO **é a seção de dúvidas**, com os marcadores
`<!-- AEO-BODY:START -->`/`END`, um `.aeo-tldr` e as 6 perguntas em `.aeo-faq`. O `.aeo-tldr` usa só
frases literais:

> Mentoria individual para gerentes e líderes. Seis meses de acompanhamento individual para ter um
> time que entrega no padrão que você espera e números que mostram o valor do seu trabalho.
> Responda a aplicação em 2 minutos. Com o perfil aprovado, você ganha uma conversa de 45 minutos
> comigo, sem custo, em que eu analiso a sua situação e digo o que precisa ajustar.

Mesma exceção de posição do Programa (o fechamento vem depois); registrar em `HARNESS_AEO.md` §B3
junto. Se a Talita escrever um "Em síntese", ele substitui o texto acima (§9).

## 4. Formulário (`#aplicacao`)

Um formulário, envio único, sem pré-captura (`parcial` nunca é enviado).

| Ordem | Campo (rótulo literal) | `name` / payload | Tipo | Obrigatório | Opções (texto → `value`) |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 1 | Seu nome | `nome_completo` | texto | sim | |
| 2 | WhatsApp com DDD | `whatsapp` | `tel`, placeholder "(11) 90000-0000", máscara da `/analise` | sim | |
| 3 | Seu e-mail (D1) | `email` | `email`, validação da `/analise` | sim | |
| 4 | Você trabalha como | `vinculo` | `<select>` começando em "Selecione" | sim | CLT → `CLT` · PJ → `PJ` |
| 5 | Seu cargo | `cargo` | `<select>` | sim | Supervisor(a) · Coordenador(a) · Gerente · Outro (texto = `value`) |
| 6 | Sua renda mensal | `faturamento_gerente` | `<select>` | sim | Até R$ 3 mil → `Até R$ 3 mil` · R$ 3 mil a R$ 5 mil → `R$ 3 a 5 mil` · R$ 5 mil a R$ 8 mil → `R$ 5 a 8 mil` · R$ 8 mil a R$ 12 mil → `R$ 8 a 12 mil` · R$ 12 mil a R$ 20 mil → `R$ 12 a 20 mil` · Acima de R$ 20 mil → `Acima de R$ 20 mil` |
| 7 | Qual é hoje o seu maior desafio na gestão? (opcional) | `maior_desafio_gerente_outro` = texto; `maior_desafio_gerente` vazio (padrão da Spec 030 §12 do CRM); **vazio → os dois vazios** | `<textarea>`, placeholder "Ex.: reviso tudo o que o time entrega..." | não | |

- **Fixos no payload:** `formulario: "mentoria"`, `posicao: "Lidero um time na empresa (gerente,
  coordenador, supervisor)"` (constante `PosicaoGerente` do CRM; M1). Campos do empresário
  (`modelo_negocio`, `tamanho_equipe`, `faturamento_mensal`, `maior_problema_gestao`) e
  `pessoas_lideradas`/`objetivo_12m*` vazios.
- **Grade:** nome e WhatsApp lado a lado; e-mail em linha inteira (D1; o layout não tem lugar para
  ele, confirmar com a Talita); "Você trabalha como" e "Seu cargo" lado a lado; renda e desafio em
  linha inteira. Uma coluna abaixo de 640 px.
- **Botão:** "Enviar aplicação". **Abaixo:** "Seus dados são usados só para entrar em contato sobre a
  sua aplicação, conforme a [LGPD](/privacidade). Nada de spam." (link em nova aba).
- **Erros:** por campo, `aria-describedby`, foco no primeiro inválido; mensagens iguais às da
  `/analise` e às do Programa para os selects.
- **Resto do payload:** igual ao Programa (`event_id`, UTMs first/last touch, `fbc`/`fbp`,
  `landing_page`, `page_url`, `referrer`, `submitted_at`). Mesmo Apps Script, mesmo `fetch` `no-cors`.

## 5. Depois do envio (briefing §1 e §3)

Mesmo mecanismo do Programa (§5 dele): envio ao Apps Script, `POST {API_BASE}/link` com o
`event_id` e novas tentativas, e o CRM decide (D2). O formulário **dá lugar** a uma das telas:

1. `{token}` → **"O seu perfil tem o que a mentoria atende"** + "Escolha o horário da nossa conversa.
   São 45 minutos, online e sem custo, em que eu analiso a sua situação e digo o que precisa
   ajustar." + o agendador (`js/agendador.js`) logo abaixo.
2. `{em_analise: true}` → **"Recebemos a sua aplicação"** + "Obrigada pelo interesse. Vou analisar o
   seu caso com atenção e, se o seu perfil for aprovado, entro em contato pelo WhatsApp." Sem agenda.
3. Falha (CRM fora, 409, tempo esgotado): tela do item 2.

Sem "[primeiro nome]": o briefing desta página não o usa (diferente do Programa). Foco no título da
tela nova (`tabindex="-1"`) e região `aria-live`.

Após "Confirmar horário": navegação para `/mentoria-gerentes-confirmado`, pela opção `aoConfirmar` do
`agendador.js` (a mesma criada na spec do Programa; se o Programa ainda não tiver sido implementado,
esta página cria a opção nos mesmos termos). Dados por `sessionStorage`
(`be_mentoria_confirmado`), nunca pela URL.

O convite do Google Agenda chega como **"Diagnóstico de Gestão de Equipes · [nome]"** (M2, feito
pelo CRM, Spec 034).

## 6. Página de confirmação (`mentoria-gerentes-confirmado.html`) — **bloqueada**

Igual ao §6 do Programa (D5): página nova com o vídeo de boas-vindas da Talita ("o único vídeo do
funil", briefing §1), `noindex, follow`, fora do sitemap e do `llms.txt`, mostra data/horário/link do
Meet de `be_mentoria_confirmado` quando houver, vídeo sem autoplay com som e com legenda, Pixel
`Schedule` e GA4 `agendamento_confirmado` aqui. **O texto da página e o vídeo não foram entregues**
(§9); falta saber se o vídeo é o mesmo do Programa ou outro.

## 7. Contrato, rastreamento e assets

Igual ao §7 do Programa, trocando:

- canonical `https://boutiqueempresarial.com.br/mentoria-gerentes`; OG `public/og-mentoria-gerentes.jpg`
  (gerada por `scripts/gen-og.mjs` a partir do hero);
- JSON-LD `WebPage` + `FAQPage` (6 perguntas) + `SpeakableSpecification` + `BreadcrumbList` (Início →
  Mentoria de Gestão Executiva);
- companion `public/mentoria-gerentes.md`; rotas `/mentoria-gerentes` e `/mentoria-gerentes.html` no
  `MARKDOWN_MAP` (deploy de infraestrutura); linha em `llms.txt` e `llms-full.txt`;
- eventos com `form: "mentoria"`; telas `mentoria_agenda` / `mentoria_em_analise`. A renda **não** vai
  em parâmetro nem à Meta (Spec 030 D9 do CRM);
- vocabulário (§B6): conferido na copy e no briefing, sem verbos proibidos;
- assets em `src/assets/mentoria-gerentes/` (FOTO 1 hero com `fetchpriority="high"`, FOTO 2 retrato
  `loading="lazy"`, AVIF/WebP/JPEG com `srcset`); logos SVG compartilhados com o Programa
  (`src/assets/logos/`, se o Programa ainda não os tiver posto em pasta própria);
- ícones dos 5 cartões de "Para quem é": SVG inline, `aria-hidden="true"`.

## 8. Dependências fora do site

| O quê | Onde | Ordem |
| :-- | :-- | :-- |
| `formulario = "mentoria"`, coluna `cargo`, corte por renda, nome do produto no convite e nos e-mails, selo "Mentoria" | Spec 034 do CRM | **1º** — sem ela, o `cargo` e o `formulario` caem em `rejected` e todo lead vai para análise (regra do gerente), inclusive quem ganha acima de R$ 8 mil |
| Apps Script: rótulo "Mentoria de Gestão" na coluna "Formulário" e no aviso; `custom_data.lead_formulario = "mentoria"` no CAPI; coluna "Cargo" na planilha | `apps_script_atualizado.gs` — **republicar o Web App é manual (Issei)** | 2º |
| `MARKDOWN_MAP` | CloudFront Function | com o site |
| Lembretes no WhatsApp (véspera e dia) | manual pela Talita (D4) | — |

## 9. Pendências (bloqueiam o ar)

1. Vídeo de boas-vindas e **texto da página de confirmação** (D5); o vídeo é o mesmo do Programa?
2. ~~SVGs dos 6 logos e permissão de uso.~~ **Resolvido em 2026-12-07:** o Issei pediu a faixa "conforme layout" (vale como ok de uso das marcas) e autorizou baixar os SVGs. Estão em `src/assets/logos/` (KPMG, Randstad, Itaú, Accenture e Vivo do Wikimedia Commons; o da Page é o do site do grupo, ver §3), nas cores originais como no layout.
3. Title (§1) e posição do campo de e-mail (§4): ok da Talita.
4. Opcional: "Em síntese" escrito pela Talita (§3.1).
5. Protótipo HTML (`claude.ai/artifact/SwrBoeGNXikYCU7zFCuvcz`) não abriu fora da conta da Talita;
   se ela exportar o HTML para a pasta, ele vira base do markup.
6. "Pontos a confirmar" da copy (p. 5): tratados como resolvidos pelo layout e pelo briefing (título
   do topo, sobrenome, 45 min, sessões online). Só "algumas horas por semana" fica como está, a menos
   que a Talita mande um número.

## 10. Testes

- `tests/mentoria-gerentes.spec.js`:
  - textos-chave e os rótulos de botão do §2, em 1440 px e 390 px (hero e fechamento trocam de
    texto); todos os CTAs apontam para `#aplicacao`;
  - contador: marcar 3 itens mostra "3 de 6"; desmarcar volta;
  - formulário: erros por campo (vazios, e-mail e WhatsApp inválidos), desafio pode ficar vazio;
  - payload interceptado (ADR e2e): `formulario: "mentoria"`, `posicao` de gerente, `vinculo`,
    `cargo`, `faturamento_gerente` com o `value` do catálogo para cada uma das 6 opções, desafio em
    `maior_desafio_gerente_outro` com `maior_desafio_gerente` vazio, campos do empresário vazios, UTMs;
  - `/link` mockado: `{token}` → "O seu perfil tem o que a mentoria atende" + agendador;
    `{em_analise:true}` → "Recebemos a sua aplicação" sem agendador; erro → tela de análise;
  - nenhum texto visível contém "8 mil" fora das opções do `<select>`; nenhum "Simulação";
  - rodapé sem `<a>`; "LGPD" leva a `/privacidade`;
  - 390 px sem scroll horizontal; barra fixa aparece depois do hero.
- `tests/agendador*.spec.js` e `tests/programa-empresario.spec.js` passam sem mudança.
- Suítes por glob (`seo`, `aeo`, `a11y`, `smoketest`) pegam a página e a confirmação.

## 11. Critérios de aceite (reprováveis)

1. `npm run gate` verde.
2. `/mentoria-gerentes` 200, indexável, no `sitemap.xml`; `/mentoria-gerentes-confirmado` 200,
   `noindex`, fora do sitemap.
3. Payload aceito pelo contrato `integracao-site.json` do CRM com a Spec 034 (fixture copiada deste
   teste).
4. Zero `<a>` no rodapé; zero links de saída além de `/privacidade`.
5. Nenhuma página existente muda de comportamento (`home`, `analise`, `formulario`, `obrigada`,
   `agendar`, `programa-empresario`: testes atuais passam sem edição).
6. Lighthouse mobile: LCP < 2,5 s no build local.

## Allowlist de implementação

- Paths: `src/mentoria-gerentes.html`, `src/mentoria-gerentes-confirmado.html`,
  `src/assets/mentoria-gerentes/`, `src/assets/logos/`, `src/js/agendador.js` (só a opção
  `aoConfirmar`, se ainda não existir), `src/js/pagina-oferta.js` (módulo comum com o Programa),
  `tests/fixtures/site/` (cópia das fixtures do CRM),
  `public/mentoria-gerentes.md`, `public/og-mentoria-gerentes.jpg`, `public/llms.txt`,
  `public/llms-full.txt`, `infra/cloudfront-functions/viewer-request.js` (só o `MARKDOWN_MAP`),
  `apps_script_atualizado.gs`, `tests/mentoria-gerentes.spec.js`, `docs/specs/`
- Efeitos proibidos: push, PR e deploy sem decisão do Issei; publicar o Web App do Apps Script;
  envio real de formulário em teste; mudar páginas existentes além do `agendador.js`.

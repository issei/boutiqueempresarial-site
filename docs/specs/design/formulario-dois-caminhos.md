# Formulário com dois caminhos: empresário e gerente

**Status**: Draft — decisões D1 a D7 aprovadas pelo Issei em 2026-10-25; textos do gerente aguardam revisão da Talita. Emenda 1 (faturamento do gerente, D8 e D9) implementada (PR #59, 2026-11-03). Emenda 2 (perguntas abertas do gerente, D10 a D12) pedida em 2026-12-03, aguarda implementação
**Fonte**: "Formulário de Diagnóstico — Especificação para o editor" (Talita, 2026-10-23)
**Emenda**: `docs/specs/pages/formulario.md` §3 (contrato de dados) e §5.1 (colunas da planilha); `docs/specs/pages/aplicacao-conversacional.md` (fluxo e devolutivas); `docs/specs/design/formulario-tracking-funil.md` (parâmetro `path`)
**CRM**: Spec 030 do `boutiqueempresarial-crm` (`specs/030-caminho-do-gerente-no-lead.md`) — **publicar o CRM antes deste site**

## Problema

O formulário só fala com o dono de empresa. A página passa a receber também gerentes, coordenadores e
supervisores, que não respondem por modelo de negócio nem faturamento. Hoje eles respondem perguntas que
não são deles, e o CRM não sabe distinguir os dois públicos para separar a oferta depois do diagnóstico.

## Solução

Uma nova primeira pergunta, obrigatória e de escolha única, decide o caminho. O caminho do empresário
continua o de hoje; o do gerente é novo e mais curto. As etapas dos dois caminhos ficam no mesmo
`src/formulario.html` e a navegação pula as que não são do caminho escolhido.

### Etapa 1 (todos): posição

**Qual é a sua posição na empresa?**

| Opção (valor de `posicao`) | Caminho | Frase de transição na etapa seguinte |
| :-- | :-- | :-- |
| Sou dono ou sócio | empresário | Agora me conta um pouco sobre a sua empresa. |
| Lidero um time na empresa (gerente, coordenador, supervisor) | gerente | Agora me conta um pouco sobre o time que você lidera. |

### Caminho empresário

Mesmas etapas e ordem de hoje (maior desafio → nome → WhatsApp → e-mail → modelo de negócio → tamanho
da equipe → faturamento). Única mudança, as faixas de `tamanho_equipe` (D1):

`Menos de 3 colaboradores` · `3 a 4 colaboradores` · `5 a 15 colaboradores` · `Mais de 15 colaboradores`

### Caminho gerente (D4: ordem da Talita)

| # | Pergunta | Chave | Opções |
| :-- | :-- | :-- | :-- |
| 1 | Nome completo | `nome_completo` | — |
| 2 | E-mail | `email` | — |
| 3 | WhatsApp | `whatsapp` | — |
| 4 | Qual é o seu vínculo com a empresa? | `vinculo` | CLT · PJ |
| 5 | Quantas pessoas respondem diretamente a você? | `pessoas_lideradas` | 3 a 5 · 6 a 10 · 11 a 20 · Mais de 20 |
| 6 | Qual é o maior desafio com o seu time hoje? | `maior_desafio_gerente` (+ `_outro`) | O time me procura para quase tudo · Preciso cobrar pendências uma por uma · Tenho dificuldade de cobrar e dar retorno sem desgastar a relação · Sou cobrado pelo resultado, mas não consigo mostrar o que o time entrega · Outro |
| 7 | O que você quer conquistar nos próximos 12 meses? | `objetivo_12m` (+ `_outro`) | Ser reconhecido pelo resultado do time · Crescer de cargo · Ter tempo para o trabalho que só eu faço · Liderar com menos desgaste · Outro |

`modelo_negocio`, `tamanho_equipe`, `faturamento_mensal` e `maior_problema_gestao` vão vazios no gerente.
`email` e `whatsapp` seguem chaves congeladas (CAPI).

### Consentimento (D2, D3)

Sem caixa de seleção nos dois caminhos: o aviso do rodapé continua sendo o consentimento, e continua
dizendo **"Ao responder"** (sustenta a pré-captura). Texto novo do rodapé:

> Esta é uma aplicação e não garante o agendamento. As vagas são limitadas. Ao responder, você autoriza o uso dos seus dados apenas
> para avaliação desta aplicação, conforme a nossa Política de Privacidade.

### Topo da página (os dois caminhos)

| Elemento | Texto |
| :-- | :-- |
| Pré-headline | Para empresários e líderes de equipe (ajuste da Talita, 29/10: igual ao da home) |
| Headline | Quantas vezes o seu time te procurou hoje? |
| Subheadline | E quantas dessas vezes precisavam mesmo de você? Em um diagnóstico de 45 minutos, eu te mostro por que o time depende tanto de você e o que mudar primeiro na forma de conduzir a equipe. |
| Autoridade | Talita Issei · 15 anos em multinacionais como KPMG, Itaú, Vivo e Accenture |
| Título da lista | O que olhamos juntos |
| Item 1 | **Como você acompanha o time:** onde estão as pendências, as prioridades e os responsáveis |
| Item 2 | **Como as decisões chegam até você:** quais precisam mesmo da sua autorização |
| Item 3 | **O que já custou caro:** erros e retrabalhos recentes, com exemplos da sua realidade |
| Acima do botão de envio | Leva cerca de 2 minutos. É uma análise individual, conduzida diretamente por mim — sem robô, sem automação. Depois do envio, eu mesma entro em contato. Deixe um número com WhatsApp. (ajuste da Talita, 29/10: "sem robô" volta; "As vagas são limitadas." entra no rodapé legal) |

O bloco `.intro` passa a aparecer na etapa de posição (a nova primeira). `<meta description>`,
`og:description` e o JSON-LD da página são revistos para não restringir o público a "empresas de serviço"
de dono (contrato do `HARNESS_AEO.md`; a home é outro arquivo e outra spec).

### Comportamento

- `data-path` em cada etapa (`empresario`, `gerente` ou ambos). `nav()` pula as fora do caminho; contador
  `n/N` e barra derivam do caminho ativo (princípio do D5 de `formulario.md`).
- Voltar à posição e trocar de opção limpa as respostas do outro caminho.
- Campos "Outro" só aparecem, e só vão no payload, com "Outro" marcado.
- Pré-captura (`sendPartial()`) igual nos dois caminhos: dispara quando nome + WhatsApp + e-mail validam e leva `posicao` (G1), que já foi respondida na etapa 1.
- WebMCP: `get_form_state`, `answer_field` e `next_step` só enxergam as etapas do caminho ativo.
- Celular: opções longas do gerente (até 72 caracteres) cabem no bloco de opções em 360 px sem rolagem
  horizontal.

### Obrigada e agendamento (D7)

Todo gerente passa por análise: a rota `link` do CRM devolve `em_analise: true` e a obrigada mostra a nota
"em análise" já existente (Spec 023 do CRM), sem seletor de datas. O fechamento personalizado do gerente
(§6) aparece acima da nota.

### Eventos

- GA4: todos os `form_*` ganham `path` (`empresario` | `gerente`). `step_name` já cobre as etapas novas.
- Pixel: `FormStart`, `ContactCaptured` e `Lead` inalterados.
- CAPI (D6): `custom_data` ganha `lead_caminho` (`empresario` | `gerente`). Vínculo, objetivo e desafio do
  gerente **não** vão à Meta; `lead_faturamento` e `lead_equipe` vão vazios no gerente. Antes de
  implementar, ler os Business Tools Terms da Meta (Platform Terms e Developer Policies já revisados em
  2026-10-25, ver o plano).

### Apps Script

- Colunas novas no fim do cabeçalho: `Posição | Vínculo | Pessoas Lideradas | Maior Desafio (Gerente) |
  Desafio Gerente (Outro) | Objetivo 12 meses | Objetivo (Outro)`. Efeito conhecido: o primeiro `doPost`
  após publicar arquiva a aba `Respostas` como `Respostas_legado_<timestamp>` (nada é apagado).
- Aba `Parciais` ganha a coluna `Posição` no fim. Efeito conhecido: o primeiro parcial após publicar arquiva a aba `Parciais`, como acontece com a `Respostas` (nada é apagado).
- E-mail interno (`notifyNewLead`) mostra o caminho e os campos dele.
- Repasse ao CRM inalterado (manda o JSON inteiro).

## Emenda 1 (2026-11-02): faturamento do gerente

**Pedido:** Issei, 2026-11-02. **CRM:** Spec 030 §11 (`boutiqueempresarial-crm`), publicar antes.

Nova última etapa do caminho gerente, depois de `objetivo_12m` (o gerente passa a ter 9 etapas contando a posição):

| # | Pergunta | Chave | Opções |
| :-- | :-- | :-- | :-- |
| 8 | Faturamento médio mensal | `faturamento_gerente` | Até R$ 3 mil · R$ 3 a 5 mil · R$ 5 a 8 mil · R$ 8 a 12 mil · R$ 12 a 20 mil · Acima de R$ 20 mil |

- Escolha única, obrigatória, mesmo padrão `cf-opts`/`radiogroup` das outras etapas; texto literal do pedido, sem devolutiva nova (regra de copy literal).
- `faturamento_gerente` vai vazio no empresário; trocar a posição limpa a resposta como os demais campos do gerente. `faturamento_mensal` continua vazio no gerente.
- **D8 (Issei 2026-11-02):** no CRM a faixa fica em coluna própria, separada do faturamento da empresa.
- **CAPI (D9, Issei 2026-11-02):** a faixa **não** vai à Meta; `lead_faturamento` segue vazio no gerente.
- GA4: `step_name` cobre a etapa nova; nenhum evento leva a faixa.
- **Apps Script:** coluna `Faturamento (Gerente)` no fim do cabeçalho (mesmo efeito conhecido: o primeiro `doPost` arquiva a aba `Respostas` como `Respostas_legado_<timestamp>`); `notifyNewLead` mostra a faixa no gerente. Publicar como nova versão da mesma implantação (mesma URL).
- Critérios: o gerente não avança sem resposta; contador e barra mostram 9 no gerente; payload do gerente com `faturamento_gerente`, do empresário sem; axe e 360 px como antes; `npm run gate` verde. Testes: `e2e/form-aplicacao.spec.js`, `tests/formulario-webmcp.spec.js`.
- Arquivos: `src/formulario.html`, `apps_script_atualizado.gs`, os testes acima e esta spec.
- Ordem: CRM (Spec 030 §11) → Apps Script → site.

## Emenda 2 (2026-12-03): perguntas abertas do gerente

**Pedido:** Issei, 2026-12-03. **CRM:** Spec 030 §12 (`boutiqueempresarial-crm`), publicar antes.

| Hoje | Depois |
| :-- | :-- |
| 5 · Quantas pessoas respondem diretamente a você? (`pessoas_lideradas`, 4 faixas) | sai |
| 6 · Qual é o maior desafio com o seu time hoje? (`maior_desafio_gerente`, 4 opções + Outro) | Qual é o maior desafio com o seu time hoje? (texto livre, `maior_desafio_gerente_outro`) |
| 7 · O que você quer conquistar nos próximos 12 meses? (`objetivo_12m`, 4 opções + Outro) | O que você quer conquistar nos próximos 6 meses? (texto livre, `objetivo_12m_outro`) |

O gerente passa a ter 8 etapas contando a posição: posição → nome → e-mail → WhatsApp → vínculo → maior desafio → objetivo → faturamento.

- **D10 (Issei, 2026-12-03):** resposta aberta com mudança no CRM, não `Outro` + texto.
- **D11 (CRM):** o texto vai nas chaves `maior_desafio_gerente_outro` e `objetivo_12m_outro`; `maior_desafio_gerente`, `objetivo_12m` e `pessoas_lideradas` vão vazias. Nenhuma chave nova no payload.
- Campo de texto (`textarea`) obrigatório, mesmo padrão das etapas de texto (`h2` + campo + `.err`), com botão "Continuar". Mensagem de erro do desafio reaproveita a de `/analise`: "Conte o seu maior desafio com o time."; a do objetivo é "Conte o que você quer conquistar." (texto novo, aguarda ok do Issei).
- **Devolutivas:** sai a de pessoas lideradas; a do vínculo passa a aparecer na etapa do desafio; depois do desafio aparece sempre a devolutiva já aprovada de `Outro` ("Os pontos mais frágeis do time").
- **Obrigada (fechamento do gerente):** sem faixa de pessoas e sem opção de desafio, todo gerente recebe o fechamento de `Outro` sem o token `[Pessoas]`: "[Nome], liderar um time traz questões bem específicas. Na sessão vamos olhar como você conduz o time hoje e por onde começar a mudar." (ajuste mínimo do texto aprovado, aguarda ok do Issei/Talita). A frase final por objetivo sai (era só para as opções; `Outro` já ficava sem frase).
- **Eventos:** GA4 `form_answer` dessas etapas sai sem `answer` (texto livre nunca vai ao GA4); Meta/CAPI inalterada (D6), o texto não vai.
- **Apps Script:** sem mudança. O texto entra nas colunas "Desafio Gerente (Outro)" e "Objetivo (Outro)", que já existem; "Pessoas Lideradas", "Maior Desafio (Gerente)" e "Objetivo 12 meses" ficam vazias nos leads novos.
- **WebMCP do formulário:** as duas etapas passam a declarar campo de texto, não lista; `pessoas_lideradas` sai.
- Critérios: o gerente não avança com o texto vazio; contador e barra mostram 8 no gerente; payload do gerente com as duas chaves `_outro` preenchidas e sem `pessoas_lideradas`; nenhum `form_answer` leva o texto; obrigada do gerente mostra o fechamento novo; empresário inalterado; axe e 360 px como antes; `npm run gate` verde. Testes: `e2e/form-aplicacao.spec.js`, `tests/formulario-webmcp.spec.js`, `tests/obrigada.spec.js`, `tests/a11y.spec.js`.
- Arquivos: `src/formulario.html`, `src/js/form-copy.js`, `src/obrigada.html` (se o fechamento estiver lá), os testes acima, `docs/specs/pages/formulario.md` (§3) e esta spec.
- Ordem: CRM (Spec 030 §12) → site. Site antes do CRM perde o texto em silêncio.

## Textos do gerente (rascunho, aguarda revisão da Talita, D5)

Rascunho no plano ("Plano: nova pergunta de posição no formulário", seção "Rascunho dos textos novos"):
devolutivas depois do vínculo, de pessoas lideradas e do maior desafio; fechamento por desafio + frase por
objetivo; texto da faixa "Menos de 3 colaboradores" do empresário. Entram em `src/js/form-copy.js` só
depois da revisão.

## Decisões

| # | Decisão (Issei, 2026-10-25) | Alternativa descartada |
| :-- | :-- | :-- |
| D1 | Faixas do empresário: Menos de 3 · 3 a 4 · 5 a 15 · Mais de 15 | Mesmas faixas do gerente |
| D2 | Rodapé da Talita com "Ao responder" em vez de "Ao enviar" | Texto literal (quebraria a pré-captura) |
| D3 | Sem caixa de consentimento, aviso no rodapé para os dois caminhos | Caixa só no gerente |
| D4 | Gerente na ordem da Talita (contato primeiro) | Desafio primeiro |
| D5 | Claude rascunha os textos do gerente; Talita revisa | Esperar a Talita escrever |
| D6 | CAPI recebe só `lead_caminho` | Nada novo; caminho + pessoas lideradas |
| D7 | Todo gerente passa por análise antes do agendamento | Só "Outro" + "Outro" |
| G1 | Pré-captura leva `posicao` junto do contato | Só o contato |

## Critérios de pronto

1. Sem resposta na posição, o formulário não avança.
2. Caminho empresário: mesmas etapas e ordem; faixas novas; payload de hoje + `posicao`.
3. Caminho gerente: 8 etapas contando a posição, na ordem da tabela; payload com os campos do gerente e
   sem modelo, tamanho, faturamento e maior problema.
4. "Outro" do gerente: campo só aparece e só vai no payload com "Outro" marcado.
5. Trocar a posição limpa o outro caminho; contador e barra mostram o total do caminho ativo.
6. Pré-captura dispara nos dois caminhos, uma vez por `event_id`, com `posicao` no payload.
7. Eventos GA4 com `path`; nenhum evento com contato ou texto livre.
8. WebMCP só expõe etapas do caminho ativo.
9. axe sem `serious`/`critical`; 360 px sem rolagem horizontal.
10. Topo e rodapé com o texto literal acima; meta e JSON-LD coerentes.
11. Obrigada do gerente: fechamento + nota "em análise", sem seletor.
12. `npm run gate` verde.

Testes: `e2e/form-aplicacao.spec.js`, `tests/formulario-webmcp.spec.js`, `tests/obrigada.spec.js`,
`tests/a11y.spec.js`, `tests/seo.spec.js`, `tests/aeo.spec.js`.

## Ordem de deploy — obrigatória

1. CRM (Spec 030) em produção.
2. Apps Script publicado no editor do Google.
3. Este site. A home nova (`home-copy-v3`) vai junto ou depois.

## Arquivos

`src/formulario.html`, `src/js/form-copy.js`, `src/obrigada.html`, `apps_script_atualizado.gs`, os testes
acima, `docs/specs/pages/formulario.md`, `docs/specs/pages/aplicacao-conversacional.md`,
`docs/specs/design/formulario-tracking-funil.md`. **Não** toca `src/index.html`, `public/index.md`,
`public/llms*.txt` nem `tests/home.spec.js` (home, outro trabalho em paralelo).

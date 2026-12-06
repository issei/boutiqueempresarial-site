# Design — página do Programa Empresário (`/programa-empresario`)

**Status:** Aprovada (2026-12-06; decisões fechadas, implementação no PR das páginas) · **Spec da página:** [`../pages/programa-empresario.md`](../pages/programa-empresario.md)
**Fonte visual:** `docs/specs/pages/programa empresario/LAYOUT PÁG.pdf` (layout aprovado pela Talita).
**Marca:** [`../adr-marca-talita-issei-programa.md`](../adr-marca-talita-issei-programa.md).

## Objetivo

Traduzir o layout aprovado para HTML/Tailwind estático em `src/`, sem React, reaproveitando os tokens
de `src/style.css` e os padrões já usados em `analise.html` (formulário embutido),
`diagnostico.html` (barra fixa no celular) e `obrigada.html` (agendador). Converter visita em
conversa de 45 minutos, com a triagem por faturamento feita pelo CRM.

## Restrições vindas do código

- Página nova em `src/` (o Vite descobre sozinha); indexável, com bloco AEO (`HARNESS_AEO.md` §B3,
  exceção de posição registrada na spec da página §3.1).
- Formulário segue o contrato da Spec 006 do CRM; marcador `formulario: "programa"` (Spec 033).
- Agenda: `js/agendador.js` + `/link` do CRM, sem lógica de faturamento no site.
- Paleta v4 (`adr-paleta-v4.md`) e tipografia do `STYLE_GUIDE.md`: o layout não pede token novo.

## Primitivos → HTML

| No layout | Primitivo do `design-system/` | Produção |
| :-- | :-- | :-- |
| botões laranja e escuro | `Button` / `ApplyLink` | `<a href="#comecar">` com as classes de botão da `analise.html` |
| eyebrow com ponto | rótulo pequeno | `<p class="eyebrow">` existente |
| itens marcáveis | `ScaleSelect` (multi) | `<label><input type="checkbox">` + contador `aria-live` |
| formulário em grade | `FormStep` | `<form>` da `analise.html`, grade de 2 colunas |
| FAQ | acordeão | `<details>/<summary>` nativo |
| linha do tempo dos pilares | — | `<ol>` com marcadores em CSS |
| barra fixa | — | padrão da `diagnostico.html` |

## Critérios de pronto (design)

1. Revisão contra `design-system/`, contra este arquivo e contra `STYLE_GUIDE.md` antes do ok
   (CLAUDE.md, passo 4). Qualquer cor fora da paleta v4 = ADR, não ajuste.
2. Contraste ≥ 4,5:1 em todo texto (axe sem `serious`/`critical`), atenção a laranja pequeno sobre
   bege (`--accent-text`) e cinza sobre escuro.
3. 390 px: uma coluna, botões de largura total ≥ 56 px, sem scroll horizontal.
4. Comparação lado a lado com o PDF em 1440 px e 390 px anexada ao PR.
5. Divergências entre layout e implementação listadas no PR, com justificativa (regra 4 do CLAUDE.md).

## Divergências já conhecidas (aprovadas)

- Campo "Seu e-mail" no formulário (D1).
- "LGPD" vira link para `/privacidade` (D7).
- Botão do fechamento "Quero começar o acompanhamento" (briefing) no lugar do texto do PDF (D8).
- Após confirmar o horário, a pessoa vai para uma página de confirmação com vídeo (D5), ainda sem copy.

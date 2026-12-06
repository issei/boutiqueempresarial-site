# Design — página da Mentoria de Gestão Executiva (`/mentoria-gerentes`)

**Status:** Aprovada (2026-12-06; decisões fechadas, implementação no PR das páginas) · **Spec da página:** [`../pages/mentoria-gerentes.md`](../pages/mentoria-gerentes.md)
**Fonte visual:** `docs/specs/pages/mentoria gerente/LAYOUT PÁG.pdf` (layout aprovado pela Talita).
**Marca:** [`../adr-marca-talita-issei-programa.md`](../adr-marca-talita-issei-programa.md).
**Gêmea:** [`programa-empresario.md`](programa-empresario.md) — mesmos primitivos e critérios; abaixo só o que muda.

## Objetivo

Traduzir o layout aprovado para HTML/Tailwind estático em `src/`, sem React, reaproveitando os tokens
de `src/style.css` e o markup que a página do Programa Empresário criar (topo, logos, dores com
contador, retrato com números, pilares, como funciona, formulário embutido, FAQ, fechamento, rodapé,
barra fixa). Converter visita em conversa de 45 minutos, com a triagem por renda feita pelo CRM.

## Restrições vindas do código

- Página nova em `src/`, indexável, com bloco AEO (exceção de posição igual à do Programa).
- Formulário segue o contrato da Spec 006 do CRM com os campos do gerente (Spec 030) e
  `formulario: "mentoria"` (Spec 034).
- Agenda: `js/agendador.js` + `/link` do CRM, sem lógica de renda no site.
- Paleta v4 e tipografia do `STYLE_GUIDE.md`: o layout não pede token novo.

## O que muda em relação ao Programa

| No layout | Produção |
| :-- | :-- |
| topo e hero em fundo **escuro** (no Programa, creme) | `--ink` de fundo, texto claro, itálico do H1 em `--accent-light` (conferir contraste) |
| moldura laranja deslocada atrás das fotos | pseudo-elemento com borda `--accent-color`, `aria-hidden` |
| faixa laranja "Segurança + Autonomia + Reconhecimento" | `<p>` em `--accent-color` de fundo, texto `--bg-color`; separadores "+" decorativos |
| "Para quem é" em 5 cartões com ícone + cartão escuro "Não é para você se" | grade 3×2 (`<ul>` de cartões + `<aside>` escuro); 1 coluna no celular |
| dores em **uma coluna** ao lado da caixa do contador | `<fieldset>` com checkboxes; caixa `position: sticky` no desktop |
| pilares com selo de prazo em cada cartão | `<ol>` de cartões; selo em `--accent-light` sobre `--card` escuro |
| "Como funciona" com números 01–04 | `<ol>` em grade 2×2 + faixa escura com CTA |
| selos "Aplicação individual · Análise da Talita · Conversa online" | `<ul>` de pílulas, sem link |
| botão com texto diferente no celular | dois `<span>`, sem JS |
| sem a seção "Daqui a seis meses" | — |

## Critérios de pronto (design)

Os do Programa (revisão contra `design-system/`, este arquivo e `STYLE_GUIDE.md`; contraste ≥ 4,5:1
com axe sem `serious`/`critical`; 390 px em uma coluna com botões ≥ 56 px; comparação lado a lado
com o PDF em 1440 px e 390 px no PR; divergências listadas no PR), mais:

1. Contraste do eyebrow laranja e do texto cinza sobre o hero escuro.
2. Contraste do texto claro sobre a faixa laranja.

## Divergências já conhecidas (aprovadas)

- Campo "Seu e-mail" no formulário (D1 do Programa).
- "LGPD" vira link para `/privacidade` (D7b).
- Sem a linha "Simulação" do protótipo (briefing §2).
- Após confirmar o horário, página de confirmação com vídeo (D5), ainda sem copy.

# ADR — marca "Talita Issei." nas páginas de oferta da Talita (Programa Empresário e Mentoria de Gestão)

**Data:** 2026-12-06 · **Status:** aceito (decisão do Issei, 2026-12-06) · **Revisão 1 (2026-12-06):**
estendido à página da Mentoria de Gestão Executiva, que usa a mesma marca no layout aprovado (o
próprio ADR pedia revisão, não extensão em silêncio).
**Fonte:** layouts aprovados (`docs/specs/pages/programa empresario/LAYOUT PÁG.pdf` e
`docs/specs/pages/mentoria gerente/LAYOUT PÁG.pdf`).

## Contexto
As páginas do site usam o wordmark "Boutique Empresarial" (`STYLE_GUIDE.md`,
`design/wordmark-logo-consistencia.md`). Os layouts aprovados das duas páginas de oferta usam no topo
o wordmark "Talita Issei." (Playfair, ponto em laranja) e, no rodapé, "© 2026 Talita Issei ·
Programa Boutique Empresarial" (Programa) ou "© 2026 Talita Issei · Mentoria de Gestão Executiva"
(Mentoria). As duas páginas são indexáveis.

## Decisão
- Em `/programa-empresario`, `/mentoria-gerentes` e nas suas páginas de confirmação, o topo e o
  rodapé usam "Talita Issei." como no layout de cada uma. O ponto usa `--accent-color`.
- O que identifica o site para buscadores e agentes não muda: `<title>` com o sufixo
  `| Boutique Empresarial` (§B1), `og:site_name` "Boutique Empresarial", nós `Organization` e
  `ProfessionalService` persistentes (§B2).
- O wordmark não vira link (rodapé e topo sem links de saída, D7 das páginas).
- As demais páginas do site não mudam.

## Consequências
- `STYLE_GUIDE.md` ganha uma linha: "Páginas de oferta da Talita (Programa, Mentoria): wordmark
  Talita Issei., ver este ADR."
- Se a marca "Talita Issei" passar a valer para outras páginas, este ADR é revisto de novo.

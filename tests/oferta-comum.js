import fs from 'node:fs';
import { test, expect } from '@playwright/test';

// Comportamento comum das páginas da Talita (src/js/pagina-oferta.js), por página:
// docs/specs/pages/programa-empresario.md e mentoria-gerentes.md §10.
// Nunca envia nada à produção: Apps Script e CRM são interceptados
// (docs/specs/adr-e2e-nao-enviar-formulario-para-producao.md).
const API = 'https://api.boutiqueempresarial.com.br/public/agendamento';
const TOKEN = 'tok_abcdefghijklmnopqrstuvwxyz0123';
// Campos que o site manda além da fixture do CRM (o Apps Script ignora coluna que não conhece).
const EXTRAS = ['consentimento', 'user_agent', 'ip_address'];

export function testarOferta(p) {
  const fixture = JSON.parse(fs.readFileSync(`tests/fixtures/site/${p.slug}.json`, 'utf8'));

  test.describe(p.slug, () => {
    let posts;
    let link;

    test.beforeEach(async ({ context }) => {
      posts = [];
      link = { status: 503, body: '{}' };
      await context.route('**/script.google.com/**', (r) => {
        posts.push(JSON.parse(r.request().postData()));
        r.fulfill({ status: 200, body: '{"result":"success"}' });
      });
      await context.route('**/api.boutiqueempresarial.com.br/**', (r) => (r.request().url() === `${API}/link`
        ? r.fulfill({ status: link.status, contentType: 'application/json', body: link.body })
        : r.fulfill({ status: 503, body: '{}' })));
      await context.route('**/api.ipify.org/**', (r) => r.abort());
      await context.route('**://connect.facebook.net/**', (r) => r.abort());
      await context.route('**://www.googletagmanager.com/**', (r) => r.abort());
      await context.addInitScript(() => {
        localStorage.setItem('be_consent', JSON.stringify({ v: 1, ts: '2026-01-01T00:00:00.000Z', cat: { analytics: true, marketing: true } }));
      });
    });

    const enviar = async (page, aberta = true) => {
      await page.fill('#f-nome', fixture.nome_completo);
      await page.fill('#f-whats', '11987654321');
      await page.fill('#f-email', 'Paula@Exemplo.com');
      for (const [id, campo] of p.selects) await page.selectOption(id, fixture[campo]);
      if (aberta) await page.fill(p.aberta.id, fixture[p.aberta.campo]);
      await page.click('#form-oferta button[type=submit]');
      await expect.poll(() => posts.length).toBe(1);
      return posts[0];
    };

    test('faixa de logos (layout, seção 3): rótulo e 6 logos com alt, carregados, sem transbordo', async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 800 });
      await page.goto(`/${p.slug}`);
      const faixa = page.locator('main section.logos');
      await expect(faixa.locator('.logos-rotulo')).toHaveText('Trajetória construída em multinacionais e grandes clientes');
      const logos = faixa.locator('img');
      await expect(logos).toHaveCount(6);
      expect(await logos.evaluateAll((els) => els.map((i) => i.alt)))
        .toEqual(['KPMG', 'Randstad', 'Michael Page', 'Itaú', 'Accenture', 'Vivo']);
      for (const img of await logos.all()) {
        await img.scrollIntoViewIfNeeded();
        await expect.poll(() => img.evaluate((i) => i.complete && i.naturalWidth > 0)).toBe(true);
        await expect(img).toHaveAttribute('loading', 'lazy');
        await expect(img).toHaveAttribute('width', /^\d+$/);
        await expect(img).toHaveAttribute('height', /^\d+$/);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
    });

    test('título, H1 e botões com o texto literal; todo CTA leva ao formulário', async ({ page }) => {
      await page.goto(`/${p.slug}`);
      await expect(page).toHaveTitle(p.titulo);
      await expect(page.locator('h1')).toHaveText(p.h1);
      // Todo link interno (fora o "pular para o conteúdo") é um CTA para o formulário.
      // Botão com rótulo de desktop e de celular: vale o de desktop.
      const ctas = await page.locator('a[href^="#"]:not(.skip-link)').evaluateAll((els) => els.map((e) => ({
        href: e.getAttribute('href'),
        texto: (e.querySelector('.so-desktop') || e).textContent.replace(/\s+/g, ' ').trim(),
      })));
      expect(ctas.map((c) => c.texto)).toEqual(p.ctas);
      for (const c of ctas) expect(c.href).toBe(`#${p.secao}`);
      await expect(page.locator('#form-oferta button[type=submit]')).toHaveText(p.enviar);
    });

    test('o contador acompanha as dores marcadas', async ({ page }) => {
      await page.goto(`/${p.slug}`);
      const dores = page.locator('.dor');
      await expect(dores).toHaveCount(6);
      await expect(page.locator('.contador-n')).toHaveText('0 de 6');
      for (const i of [0, 2, 4]) await dores.nth(i).click();
      await expect(page.locator('.contador-n')).toHaveText('3 de 6');
    });

    test('campos obrigatórios mostram erro; a pergunta aberta pode ficar vazia', async ({ page }) => {
      await page.goto(`/${p.slug}`);
      await page.click('#form-oferta button[type=submit]');
      for (const campo of ['nome_completo', 'whatsapp', 'email', ...p.selects.map(([, c]) => c)]) {
        await expect(page.locator(`#err-${campo}`)).toBeVisible();
      }
      expect(posts).toHaveLength(0);
      const d = await enviar(page, false);
      expect(d[p.aberta.campo]).toBe('');
      if (p.lista) expect(d[p.lista]).toBe('');
    });

    test('o payload segue a fixture do CRM', async ({ page }) => {
      await page.goto(`/${p.slug}?utm_source=meta&utm_id=${fixture.utm_id}`);
      const d = await enviar(page);
      const chaves = Object.keys(fixture);
      for (const k of chaves) expect(d, `falta ${k}`).toHaveProperty(k);
      for (const k of Object.keys(d)) expect(chaves.concat(EXTRAS), `sobra ${k}`).toContain(k);
      for (const k of p.comparar) expect(d[k], k).toBe(fixture[k]);
      expect(d.consentimento).toBe(true);
      expect(d.utm_id).toBe(fixture.utm_id);
      expect(d.event_id).toMatch(/^[0-9a-f-]{36}$/);
    });

    test('token do /link abre a agenda no mesmo bloco', async ({ page }) => {
      link = { status: 200, body: JSON.stringify({ token: TOKEN }) };
      await page.goto(`/${p.slug}`);
      await enviar(page);
      await expect(page.locator('#tela-agenda')).toBeVisible();
      await expect(page.locator('#form-oferta')).toBeHidden();
      await expect(page.locator('#tela-agenda [data-tela-titulo]')).toHaveText(p.agenda);
    });

    for (const [caso, resposta] of [['em_analise', { status: 200, body: '{"em_analise":true}' }], ['erro', { status: 500, body: '{}' }]]) {
      test(`/link com ${caso} mostra a tela de análise`, async ({ page }) => {
        link = resposta;
        await page.goto(`/${p.slug}`);
        await enviar(page);
        await expect(page.locator('#tela-analise [data-tela-titulo]')).toHaveText(p.analise);
        await expect(page.locator('#tela-agenda')).toBeHidden();
      });
    }

    test('sem "30 mil" fora do select, rodapé sem link, LGPD aponta para /privacidade', async ({ page }) => {
      await page.goto(`/${p.slug}`);
      const texto = await page.evaluate(() => {
        const c = document.body.cloneNode(true);
        c.querySelectorAll('select, script').forEach((e) => e.remove());
        return c.textContent;
      });
      expect(texto).not.toContain('30 mil');
      await expect(page.locator('footer a')).toHaveCount(0);
      await expect(page.locator('#form-oferta .leg a')).toHaveAttribute('href', '/privacidade');
    });

    test('no celular: sem rolagem lateral e barra fixa só depois do hero', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`/${p.slug}`);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
      const barra = page.locator('.cta-fixa');
      await expect(barra).toBeHidden();
      await page.locator('.dor').first().scrollIntoViewIfNeeded();
      await expect(barra).toBeVisible();
      await page.locator(`#${p.secao}`).scrollIntoViewIfNeeded();
      await expect(barra).toBeHidden();
    });
  });
}

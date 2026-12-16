import fs from 'node:fs';
import { test, expect } from '@playwright/test';

// Página /analise (noindex). Layout e texto: "Página Análise - nova versão (4)" (16/12); página de entrada
// em docs/specs/design/pagina-analise-operacao.md. O rótulo do CTA e o destino são afirmados
// literalmente: são o que liga a página à aplicação.
const CTA = 'Quero a análise da minha operação';
const H1 = 'Seu time cresceu, os custos subiram e o lucro não acompanhou.';
const SUB = 'Em 45 minutos, você descobre onde a sua operação perde dinheiro e sai sabendo o que ajustar primeiro para reduzir o prejuízo.';

const H2 = [
    'Em 45 minutos, eu olho com você como o trabalho é feito na sua empresa: o que depende de você para ser entregue, onde a operação perde dinheiro e o que ajustar primeiro.',
    'Veja se isto acontece na sua empresa',
    'Por que contratar mais gente não aumenta o lucro na mesma proporção',
    'Quanto custa você conferir, responder e decidir tudo pelo time?',
    'Empresários que deixaram de conferir tudo',
    'O que você leva dos 45 minutos',
    'Se fizer sentido, eu te acompanho por 6 meses até a empresa funcionar sem depender de você',
    'Eu sou a Talita Issei.',
    'Quero a análise da minha operação',
    'Perguntas frequentes',
    'Antes de planejar o próximo trimestre, veja onde a sua empresa perde dinheiro hoje.',
];

const SINAIS = [
    'A entrega fica pronta, mas só vai para o cliente depois que você confere.',
    'O time te chama no WhatsApp para decidir o que poderia resolver sozinho.',
    'Você explica a mesma coisa pela décima vez, para a mesma pessoa.',
    'Você contratou mais gente, a folha subiu, e o seu trabalho subiu junto.',
    'Você paga uma ferramenta, e os pedidos continuam chegando pelo WhatsApp.',
    'Quem entra demora meses para trabalhar sozinho, e quem treina é você.',
    'Quando você passa um dia fora, o trabalho para esperando você voltar.',
    'Você adia um cliente novo porque não sabe quem vai conseguir entregar.',
];

const FAQ = [
    'Tem custo?',
    'Preciso levar números ou relatórios?',
    'Já tentei ferramenta, consultoria ou contratar um gerente e nada mudou. Serve para mim?',
    'Estou sem tempo nenhum. Faz sentido agendar?',
    'Vou receber uma proposta no final?',
];

// textContent, não innerText: o eyebrow e outros rótulos aplicam text-transform.
const texto = (page, seletor) => page.locator(seletor).first().evaluate((e) => e.textContent.replace(/\s+/g, ' ').trim());

let posts;

test.beforeEach(async ({ context }) => {
    posts = [];
    // Nenhum envio chega à produção (docs/specs/adr-e2e-nao-enviar-formulario-para-producao.md).
    await context.route('**/script.google.com/**', (r) => {
        posts.push(JSON.parse(r.request().postData()));
        r.fulfill({ status: 200, contentType: 'application/json', body: '{"result":"success"}' });
    });
    await context.route('**/api.boutiqueempresarial.com.br/**', (r) => r.fulfill({ status: 503, body: '{}' }));
    await context.route('**/api.ipify.org/**', (r) => r.abort());
    await context.route('**://connect.facebook.net/**', (r) => r.abort());
    await context.route('**://www.googletagmanager.com/**', (r) => r.abort());
    // Sem o banner de cookies cobrindo o formulário (o banner tem suíte própria).
    await context.addInitScript(() => {
        localStorage.setItem('be_consent', JSON.stringify({ v: 1, ts: '2026-01-01T00:00:00.000Z', cat: { analytics: true, marketing: true } }));
    });
});

async function preencher(page) {
    await page.fill('#f-nome', 'Maria Teste');
    await page.fill('#f-whats', '11987654321');
    await page.fill('#f-email', 'Maria@Exemplo.com');
    await page.locator('input[name=faturamento_mensal][value="R$ 100 mil a R$ 300 mil/mês"]').check({ force: true });
    await page.locator('input[name=tamanho_equipe][value="5 a 10 colaboradores"]').check({ force: true });
    await page.fill('#f-desafio', 'As entregas voltam para ajuste.');
}

test.describe('analise', () => {
    test('carrega os elementos principais', async ({ page }) => {
        await page.goto('/analise');
        await expect(page).toHaveTitle('Análise de Operação e Equipe | Boutique Empresarial');
        await expect(page.locator('header')).toBeVisible();
        expect(await texto(page, 'h1')).toBe(H1);
        await expect(page.locator('h1 em')).toHaveText('o lucro não acompanhou.');
    });

    test('a fonte não mudou: Playfair nos títulos e Inter no corpo', async ({ page }) => {
        await page.goto('/analise');
        const fonte = (sel) => page.locator(sel).first().evaluate((e) => getComputedStyle(e).fontFamily);
        expect(await fonte('h1')).toContain('Playfair Display');
        expect(await fonte('main p')).toContain('Inter');
    });

    test('o H1 tem teto de 3rem', async ({ page }) => {
        await page.setViewportSize({ width: 1600, height: 900 });
        await page.goto('/analise');
        const px = await page.locator('h1').evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
        expect(px).toBeLessThanOrEqual(48);
    });

    test('os h2 seguem a ordem do layout', async ({ page }) => {
        await page.goto('/analise');
        const h2 = await page.locator('main h2').evaluateAll((els) => els.map((e) => e.textContent.replace(/\s+/g, ' ').trim()));
        expect(h2).toEqual(H2);
    });

    test('hero, faixa de logos e fechamento trazem o texto literal do layout', async ({ page }) => {
        await page.goto('/analise');
        expect(await texto(page, '.hero .eyebrow')).toBe('Para empresários que vendem serviços e já têm equipe');
        expect(await texto(page, '.hero .lead')).toBe(SUB);
        expect(await texto(page, '.hero-nota')).toBe('Você responde 6 perguntas em 2 minutos.');
        expect(await texto(page, '.logos-rotulo')).toBe('Trajetória construída em multinacionais e grandes clientes');
        expect(await page.locator('.logos-lista img').evaluateAll((els) => els.map((e) => e.alt))).toEqual(['KPMG', 'Randstad', 'Itaú', 'Accenture', 'Vivo']);
        expect(await texto(page, '.final .micro')).toBe('45 minutos · 1:1 com a Talita · Sem custo para empresas aprovadas');
        expect(await texto(page, 'footer')).toContain('Boutique Empresarial © 2026');
    });

    test('os oito sinais são caixas de marcar e o contador acompanha', async ({ page }) => {
        await page.goto('/analise');
        const rotulos = page.locator('.sinal');
        await expect(rotulos).toHaveCount(8);
        expect(await rotulos.allTextContents()).toEqual(SINAIS);
        await expect(page.locator('.contador')).toContainText('0 de 8');

        await rotulos.nth(0).click();
        await rotulos.nth(3).click();
        await expect(page.locator('#sinais-n')).toHaveText('2');
        await rotulos.nth(0).click();
        await expect(page.locator('#sinais-n')).toHaveText('1');
    });

    test('calculadora: 12 h a R$ 250 dá R$ 12.990 por mês e acompanha os botões', async ({ page }) => {
        await page.goto('/analise');
        await expect(page.locator('#calc-mes')).toHaveText('R$ 12.990');
        await expect(page.locator('#calc-ano')).toHaveText('R$ 155.880');
        await page.getByRole('button', { name: 'Mais 1 hora' }).click();
        await expect(page.locator('#calc-h')).toHaveText('13 h');
        await expect(page.locator('#calc-mes')).toHaveText('R$ 14.073'); // 13 × 250 × 4,33
        await page.getByRole('button', { name: 'Menos R$ 50' }).click();
        await expect(page.locator('#calc-v')).toHaveText('R$ 200');
        await expect(page.locator('#calc-ano')).toHaveText('R$ 135.096'); // round(13 × 200 × 4,33) × 12
        await expect(page.locator('#calc a.btn')).toHaveText('Quero ver onde está o prejuízo');
    });

    test('sem JavaScript a página continua legível', async ({ browser }) => {
        const ctx = await browser.newContext({ javaScriptEnabled: false });
        const page = await ctx.newPage();
        await page.goto('/analise');
        await expect(page.locator('.contador')).toContainText('0 de 8');
        await expect(page.locator('#calc-mes')).toHaveText('R$ 12.990');
        await expect(page.locator('.stepper button').first()).toBeHidden();
        await expect(page.locator('#form-aplicar')).toBeVisible();
        await expect(page.locator('.aeo-faq details')).toHaveCount(FAQ.length);
        await ctx.close();
    });

    test('o ciclo, os quatro itens da análise e o antes e depois', async ({ page }) => {
        await page.goto('/analise');
        expect(await page.locator('.ciclo li').allTextContents()).toEqual([
            'Entra alguém novo', 'Aprende perguntando para você', 'Cada um faz do seu jeito', 'A entrega volta para você conferir',
        ]);
        expect(await page.locator('.leva-lista h3').allTextContents()).toEqual([
            'O que hoje depende de você',
            'Onde a operação perde dinheiro',
            'O que fazer antes de contratar',
            'O que ajustar primeiro',
        ]);
        expect(await page.locator('.antes-depois th').allTextContents()).toEqual(['Hoje', 'Daqui a 6 meses']);
        await expect(page.locator('.antes-depois tbody tr')).toHaveCount(3);
    });

    test('prova social: três prints com o segmento e texto alternativo', async ({ page }) => {
        await page.goto('/analise');
        expect(await page.locator('.prints figcaption').allTextContents()).toEqual([
            'Segmento: Advocacia internacional', 'Segmento: Agência de marketing', 'Segmento: Lançamentos digitais',
        ]);
        for (const alt of await page.locator('.prints img').evaluateAll((els) => els.map((e) => e.alt))) {
            expect(alt.length).toBeGreaterThan(40);
        }
    });

    test('as imagens da página existem', async ({ page, request }) => {
        await page.goto('/analise');
        const srcs = await page.locator('main img').evaluateAll((els) => els.map((e) => e.getAttribute('src')));
        expect(srcs).toHaveLength(10); // hero, 5 logos, 3 prints, Talita
        for (const src of srcs) expect((await request.get(src)).status(), src).toBe(200);
    });

    test('regras de texto: sem "dono", sem "Diagnóstico Gratuito"', async ({ page }) => {
        await page.goto('/analise');
        const corpo = await page.evaluate(() => {
            const c = document.body.cloneNode(true);
            c.querySelectorAll('script, noscript').forEach((s) => s.remove());
            return c.textContent;
        });
        expect(corpo, '"dono" na página').not.toMatch(/\bdon[oa]s?\b/i);
        expect(corpo, '"Diagnóstico Gratuito" na página').not.toMatch(/diagn[oó]stico gratuito/i);
        for (const termo of ['garante', 'elimina', 'assegura']) expect(corpo, `"${termo}" na página`).not.toContain(termo);
    });

    // Regra de 24/11: em nenhum texto, atributo ou metadado servido.
    test('sem "grátis" nem "gratuita" em toda a página', async ({ page }) => {
        const html = await (await page.request.get('/analise')).text();
        expect(html).not.toMatch(/gr[aá]tis|gratuit/i);
    });

    test('metadados e imagem de prévia próprios de /analise', async ({ page, request }) => {
        await page.goto('/analise');
        for (const sel of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
            await expect(page.locator(sel)).toHaveAttribute('content', SUB);
        }
        for (const sel of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
            await expect(page.locator(sel)).toHaveAttribute('content', 'https://boutiqueempresarial.com.br/og-analise.jpg');
        }
        expect((await request.get('/og-analise.jpg')).status()).toBe(200);
    });

    test('textos de 16/12: quadro, contador, ciclo, bio, para quem, aplicação e FAQ', async ({ page }) => {
        await page.goto('/analise');
        expect(await page.locator('.dados dd').allTextContents()).toEqual(['45', '1:1', 'Sem custo']);
        expect(await page.locator('.dados dt').allTextContents()).toEqual(['minutos', 'com a Talita Issei', 'para empresas aprovadas']);
        const corpo = await texto(page, 'main');
        for (const t of [
            'Você sai com as 3 prioridades, em ordem, para reduzir o prejuízo já na próxima semana.',
            'Toque nas frases ao lado. Cada frase marcada é um lugar onde você paga o time e ainda faz parte do trabalho junto.',
            'E isso se repete a cada contratação.',
            'Quando o jeito certo está escrito e o time sabe o que pode decidir sozinho, cada pessoa contratada passa a produzir, e você deixa de conferir tudo.',
            'É isso que eu identifico com você na Análise de Operação e Equipe.',
            'R$ 155.880 por ano, sem contar o retrabalho do time.',
            'A decisão de seguir é sua. O acompanhamento é pensado para empresas que faturam a partir de R$ 30 mil por mês.',
            'Consultora de processos, indicadores e liderança',
            'Você é empresário ou sócio de uma empresa de serviço com 5 ou mais pessoas, fatura a partir de R$ 30 mil por mês, precisa conferir quase tudo o que o time faz e quer crescer sem contratar no mesmo ritmo.',
            'Se a sua empresa for aprovada, você já agenda a análise na tela seguinte.',
            'Faço 3 análises por semana, porque cada uma é conduzida por mim.',
            'Esta é uma aplicação. Seus dados são usados só para avaliá-la, conforme a Política de Privacidade.',
            'Serve. Eu olho o que já foi feito: quem montou o processo, onde ele ficou e se alguém acompanhou até o time usar. É aí que costuma estar o motivo de não ter funcionado.',
            'São 45 minutos. Se a maior parte da sua semana vai para conferir e responder o time, é desse tempo que a análise trata.',
        ]) expect(corpo).toContain(t);
        expect(await page.locator('.aeo-faq summary').allTextContents()).toEqual(FAQ);
        await expect(page.locator('label[for="f-desafio"]')).toHaveText('Qual é hoje o seu principal desafio com o time?');
        await expect(page.locator('#f-enviar')).toHaveText('Enviar e agendar a análise');
        // Saíram com a versão de 16/12.
        for (const antigo of ['Dois caminhos', 'plano de ação de 30 dias', 'Para quem é esta análise', 'Por que agora', 'O meu time não segue processo nenhum']) {
            expect(corpo).not.toContain(antigo);
        }
        await expect(page.locator('.aeo-tldr')).toHaveCount(0);
    });

    test('quadro e ciclo: lado a lado no desktop, empilhados a 390 px', async ({ page }) => {
        const caixas = (sel) => page.locator(sel).evaluateAll((els) => els.map((e) => { const b = e.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y) }; }));
        await page.setViewportSize({ width: 1280, height: 900 });
        await page.goto('/analise');
        for (const sel of ['.dados > div', '.ponto-grid > div', '.prints figure']) {
            const c = await caixas(sel);
            expect(new Set(c.map((b) => b.x)).size, `${sel} no desktop`).toBe(c.length);
        }
        await page.setViewportSize({ width: 390, height: 844 });
        for (const sel of ['.dados > div', '.ponto-grid > div', '.prints figure']) {
            const c = await caixas(sel);
            expect(new Set(c.map((b) => b.x)).size, `${sel} a 390 px`).toBe(1);
            expect(c.every((b, i) => i === 0 || b.y > c[i - 1].y)).toBe(true);
        }
    });

    test('todo CTA leva a #aplicar', async ({ page }) => {
        await page.goto('/analise');
        // Seis CTAs: hero, "por que isso acontece", calculadora, "o que você leva", fechamento e a barra
        // fixa do mobile. Contar antes impede que a suíte passe caso um deles suma.
        const ctas = page.locator('a.btn');
        await expect(ctas).toHaveCount(6);
        for (const cta of await ctas.evaluateAll((els) => els.map((e) => ({ href: e.getAttribute('href'), texto: e.textContent.trim() })))) {
            expect(cta.href, `CTA "${cta.texto}" com destino divergente`).toBe('#aplicar');
            expect([CTA, 'Quero ver onde está o prejuízo'], 'rótulo de CTA divergente').toContain(cta.texto);
        }
        await expect(page.locator('.apply-link')).toHaveAttribute('href', '#aplicar');
        await expect(page.locator('.apply-link')).toHaveText('Quero a análise');
        // Nenhum link da página aponta mais para o formulário antigo.
        await expect(page.locator('a[href*="formulario"]')).toHaveCount(0);
        await expect(page.locator('section#aplicar form#form-aplicar')).toHaveCount(1);
    });

    test('formulário: campo vazio mostra erro no próprio campo e nada é enviado', async ({ page }) => {
        let dialogo = false;
        page.on('dialog', (d) => { dialogo = true; d.dismiss(); });
        await page.goto('/analise');
        await page.locator('#f-enviar').click();
        for (const id of ['nome_completo', 'whatsapp', 'email', 'faturamento_mensal', 'tamanho_equipe', 'desafio']) {
            await expect(page.locator(`#err-${id}`), `sem erro em ${id}`).toBeVisible();
        }
        await expect(page.locator('#err-desafio')).toHaveText('Conte qual é hoje o seu principal desafio com o time.');
        await expect(page.locator('#f-nome')).toHaveAttribute('aria-invalid', 'true');
        await expect(page.locator('#f-nome')).toBeFocused();
        expect(dialogo, 'alerta do navegador').toBe(false);
        expect(posts).toHaveLength(0);

        // Corrigir apaga o erro daquele campo.
        await page.fill('#f-nome', 'Maria');
        await expect(page.locator('#err-nome_completo')).toBeHidden();
    });

    test('formulário: as faixas são botões clicáveis e acessíveis pelo nome', async ({ page }) => {
        await page.goto('/analise');
        await page.getByRole('radio', { name: '11 a 20' }).check();
        await expect(page.locator('input[name=tamanho_equipe][value="11 a 20 colaboradores"]')).toBeChecked();
        await page.locator('.opcao', { hasText: 'R$ 30 a 100 mil' }).click();
        await expect(page.locator('input[name=faturamento_mensal][value="R$ 30 mil a R$ 100 mil/mês"]')).toBeChecked();
    });

    test('formulário: envia os 6 campos com UTM para o Apps Script e leva à obrigada', async ({ page }) => {
        await page.goto('/analise?utm_source=meta&utm_medium=paid_social&utm_campaign=c1');
        await preencher(page);
        await page.locator('#f-enviar').click();
        await page.waitForURL(/\/obrigada\.html\?.*eid=/);

        expect(posts).toHaveLength(1);
        const d = posts[0];
        expect(d.nome_completo).toBe('Maria Teste');
        expect(d.whatsapp).toBe('(11) 98765-4321');
        expect(d.email).toBe('maria@exemplo.com');
        // Faturamento: mesmos valores gravados pelo formulario.html (comparáveis com os antigos).
        expect(d.faturamento_mensal).toBe('R$ 100 mil a R$ 300 mil/mês');
        expect(d.tamanho_equipe).toBe('5 a 10 colaboradores');
        expect(d.maior_problema_gestao).toBe('Outro');
        expect(d.maior_problema_gestao_outro).toBe('As entregas voltam para ajuste.');
        expect(d.utm_source).toBe('meta');
        expect(d.utm_campaign).toBe('c1');
        expect(d.first_utm_source).toBe('meta');
        expect(d.landing_page).toBe('/analise');
        expect(d.consentimento).toBe(true);
        expect(d.formulario).toBe('analise'); // Spec 032 do CRM
        expect(d.parcial).toBeUndefined();
        expect(d.event_id).toMatch(/^[0-9a-f-]{36}$/);
        expect(new URL(page.url()).searchParams.get('eid')).toBe(d.event_id);
        expect(await page.evaluate(() => JSON.parse(localStorage.getItem('be_perfil')))).toEqual({ formulario: 'analise' });
    });

    test('a barra de CTA fixa é só do mobile', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto('/analise');
        await expect(page.locator('.cta-fixa'), 'barra fixa ausente no mobile').toBeVisible();

        // No desktop ela sobraria: a página já tem CTAs em fluxo.
        await page.setViewportSize({ width: 1280, height: 900 });
        await expect(page.locator('.cta-fixa'), 'barra fixa vazando para o desktop').toBeHidden();
    });

    test('390 px: sem scroll horizontal, a barra some sobre o formulário e o rodapé fica acima dela', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto('/analise');

        const largura = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(largura, 'scroll horizontal em 390 px').toBeLessThanOrEqual(0);

        await page.locator('.hero-cta a').click();
        await expect(page.locator('#f-nome')).toBeInViewport();
        await expect(page.locator('.cta-fixa'), 'barra fixa cobrindo o formulário').toBeHidden();

        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        await expect(page.locator('.cta-fixa')).toBeVisible();
        const barra = await page.locator('.cta-fixa').boundingBox();
        const rodape = await page.locator('footer').last().boundingBox();
        expect(rodape.y + rodape.height, 'rodapé coberto pela barra fixa').toBeLessThanOrEqual(barra.y + 1);
    });

    test('página de entrada: noindex, fora do sitemap e sem disputar a home', async ({ page }) => {
        await page.goto('/analise');
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
        await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
        await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
        await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://boutiqueempresarial.com.br/analise');
        // O gate faz o build antes dos testes: o sitemap do dist não lista a página.
        const sitemap = new URL('../dist/sitemap.xml', import.meta.url);
        if (fs.existsSync(sitemap)) expect(fs.readFileSync(sitemap, 'utf8')).not.toContain('/analise');
        // A home continua a de antes: não aponta para a página nova.
        await page.goto('/');
        await expect(page.locator('a[href*="analise"]')).toHaveCount(0);
    });
});

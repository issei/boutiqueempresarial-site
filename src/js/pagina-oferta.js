/**
 * Páginas de oferta da Talita: /programa-empresario e /mentoria-gerentes.
 * Specs: docs/specs/pages/programa-empresario.md e mentoria-gerentes.md (§3–§5, §7).
 * Um módulo para as duas, configurado pelo JSON em <script id="oferta-config">.
 *
 * Faz: contador "0 de 6", barra fixa no celular, validação e envio do formulário ao Apps Script
 * (mesmo contrato da /analise, Spec 006 do CRM), troca do event_id pelo link (/link do CRM, com
 * novas tentativas) e as duas telas: agenda (token) ou análise (em_analise, ou qualquer falha).
 * Quem decide a tela é o CRM: o site não lê faturamento nem renda.
 * Nunca põe nome, contato, renda, cargo ou texto livre em evento de GA4/Meta, nem na URL.
 */

const G_URL = 'https://script.google.com/macros/s/AKfycbxRfDJx9yIZcS-fFVjVAVQuAY-qVWvYKMs9KCHSbMRRE78LPjYjrnb20KJrAPlj_NIo/exec';
const API_BASE = 'https://api.boutiqueempresarial.com.br/public/agendamento';
const IP_URL = 'https://api.ipify.org?format=json';
const TRACK_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'];
const TOKEN_RE = /^[A-Za-z0-9_.-]{20,200}$/; // mesmo formato de agendar.js
const TENTATIVAS = 6;
const ESPERA_MS = 2000;
const TIMEOUT_MS = 10000;

const $ = (id) => document.getElementById(id);
const cfg = JSON.parse($('oferta-config').textContent);
const form = $('form-oferta');

// ── Contador das dores ────────────────────────────────────────────────────
const dores = document.querySelectorAll('.dor input');
const contagem = $('dores-n');
dores.forEach((b) => b.addEventListener('change', () => {
  contagem.textContent = [...dores].filter((x) => x.checked).length;
}));

// ── Barra fixa (celular): depois do hero, fora do bloco do formulário ──────
const barra = document.querySelector('.cta-fixa');
if (barra && 'IntersectionObserver' in window) {
  const visivel = { hero: true, form: false };
  const sync = () => { barra.hidden = visivel.hero || visivel.form; };
  const observar = (el, chave) => new IntersectionObserver((es) => {
    visivel[chave] = es[0].isIntersecting;
    sync();
  }).observe(el);
  observar(document.querySelector('.hero'), 'hero');
  observar($(cfg.secao), 'form');
}

// ── Rastreamento ──────────────────────────────────────────────────────────
function track(name, params, metaEvent) {
  try { gtag('event', name, params || {}); } catch { /* bloqueador */ }
  if (metaEvent) { try { fbq('trackCustom', metaEvent); } catch { /* idem */ } }
}

const uuid = () => {
  try { if (crypto?.randomUUID) return crypto.randomUUID(); } catch { /* fallback */ }
  return `lead-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
};
const EVENT_ID = uuid();

const qp = (k) => { try { return new URLSearchParams(location.search).get(k) || ''; } catch { return ''; } };
const cookie = (k) => {
  const m = document.cookie.match(`(^|;)\\s*${k}\\s*=\\s*([^;]+)`);
  return m ? decodeURIComponent(m[2]) : '';
};
const store = (k, v) => { try { if (v) sessionStorage.setItem(k, v); } catch { /* modo privado */ } };
const recall = (k) => { try { return sessionStorage.getItem(k) || ''; } catch { return ''; } };

// Último toque não direto: URL → cookie be_attr → sessionStorage (design/atribuicao-utm.md).
// utm_id não está em attribution.js; vem da URL ou da sessão (fixture de contrato do CRM).
const ATTR = window.BE_ATTR || { first: {}, last: {} };
const tracking = {};
[...TRACK_KEYS, 'utm_id'].forEach((k) => {
  const v = qp(k) || ATTR.last[k] || recall(`be_${k}`);
  store(`be_${k}`, v);
  tracking[k] = v;
});

// IP público: best-effort, nunca bloqueia o envio.
let clientIp = '';
if (window.AbortController) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 2500);
  fetch(IP_URL, { signal: ctl.signal, cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => { if (j?.ip) clientIp = j.ip; })
    .catch(() => { /* opcional */ })
    .finally(() => clearTimeout(t));
}

// ── Formulário ────────────────────────────────────────────────────────────
const digits = (v) => (v || '').replace(/\D/g, '');
const localDigits = (v) => { const d = digits(v); return d.length > 11 ? d.slice(-11) : d; };

// Máscara do celular, a mesma da /analise.
form.elements.whatsapp.addEventListener('input', (e) => {
  let v = digits(e.target.value).slice(0, 13);
  let ddi = '';
  if (v.length > 11) { ddi = `+${v.slice(0, v.length - 11)} `; v = v.slice(-11); }
  if (v.length > 2) v = `(${v.substring(0, 2)}) ${v.substring(2)}`;
  if (v.length > 9) v = `${v.substring(0, 10)}-${v.substring(10)}`;
  e.target.value = ddi + v;
});

const value = (name) => (form.elements[name]?.value || '').trim();

function setError(name, msg) {
  const err = $(`err-${name}`);
  if (!err) return;
  err.closest('.campo').classList.toggle('erro', !!msg);
  err.hidden = !msg;
  err.textContent = msg || '';
  form.elements[name].setAttribute('aria-invalid', msg ? 'true' : 'false');
}

// Mensagens iguais às da /analise.
function erroDe(el) {
  const v = value(el.name);
  if (el.name === 'nome_completo') return v ? '' : 'Informe o seu nome.';
  if (el.name === 'whatsapp') {
    if (!v) return 'Informe o seu WhatsApp com DDD.';
    return localDigits(v).length < 10 ? 'Informe um WhatsApp válido com DDD.' : '';
  }
  if (el.name === 'email') {
    if (!v) return 'Informe o seu e-mail.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Informe um e-mail válido.';
  }
  return el.required && !v ? 'Selecione uma opção.' : '';
}

function validate() {
  let primeiro = null;
  for (const el of form.querySelectorAll('[name]')) {
    const msg = erroDe(el);
    setError(el.name, msg);
    if (msg) {
      track('form_validation_error', { step_name: el.name, form: cfg.formulario });
      primeiro = primeiro || el;
    }
  }
  primeiro?.focus();
  return !primeiro;
}

let comecou = false;
form.addEventListener('input', (e) => {
  if (!comecou) { comecou = true; track('form_begin', { form: cfg.formulario }, 'FormStart'); }
  setError(e.target.name, '');
});

/* Payload: o contrato da /analise (Spec 006), com os campos fixos da página e
 * tests/fixtures/site/<página>.json como referência. A pergunta aberta vazia deixa os dois
 * campos vazios; preenchida, marca a lista fechada com "Outro" quando a página pede (cfg.marcaOutro). */
function collect() {
  const d = { ...cfg.fixos };
  for (const el of form.querySelectorAll('[name]')) d[el.name] = value(el.name);
  d.email = d.email.toLowerCase();
  for (const [aberta, lista] of Object.entries(cfg.marcaOutro || {})) d[lista] = d[aberta] ? 'Outro' : '';
  Object.assign(d, { event_id: EVENT_ID, consentimento: true, formulario: cfg.formulario });
  [...TRACK_KEYS, 'utm_id'].forEach((k) => { d[k] = tracking[k] || ''; });
  TRACK_KEYS.forEach((k) => { d[`first_${k}`] = ATTR.first[k] || ''; });
  d.first_touch_at = ATTR.first.at || '';
  d.last_touch_at = ATTR.last.at || '';
  d.landing_page = ATTR.last.landing || '';
  d.user_agent = navigator.userAgent;
  d.page_url = location.href;
  d.referrer = document.referrer || '';
  d.ip_address = clientIp;
  d.fbc = cookie('_fbc') || (tracking.fbclid ? `fb.1.${Date.now()}.${tracking.fbclid}` : '');
  d.fbp = cookie('_fbp');
  d.submitted_at = new Date().toISOString();
  return d;
}

// ── /link: event_id → token (agenda) ou em_analise ───────────────────────
// → { token } | { emAnalise } | { repetir } | {} (falha: tela de análise)
async function trocar() {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(`${API_BASE}/link`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      body: JSON.stringify({ event_id: EVENT_ID }),
      signal: ctl.signal,
    });
    if (r.status === 202) return { repetir: true };
    if (r.status !== 200) return {};
    const { token, em_analise: emAnalise } = await r.json();
    if (TOKEN_RE.test(token)) return { token };
    return emAnalise === true ? { emAnalise: true } : {};
  } catch {
    return {};
  } finally {
    clearTimeout(t);
  }
}

// ── Telas pós-envio: o formulário dá lugar à tela, no mesmo bloco ─────────
const primeiroNome = () => value('nome_completo').split(/\s+/)[0] || '';

function mostrarTela(id) {
  const tela = $(id);
  tela.querySelectorAll('[data-primeiro-nome]').forEach((el) => { el.textContent = primeiroNome(); });
  form.hidden = true;
  tela.hidden = false;
  tela.querySelector('[data-tela-titulo]').focus();
  track(`${cfg.formulario}_${id === 'tela-agenda' ? 'agenda' : 'em_analise'}`, { form: cfg.formulario });
}

async function mostrarAgenda(token) {
  const { iniciarAgendador } = await import('./agendador.js');
  mostrarTela('tela-agenda');
  iniciarAgendador({
    alvo: $('agendador'),
    token,
    embutido: true,
    aoConfirmar: (dados) => {
      // Só por sessionStorage, nunca pela URL (spec §5).
      try { sessionStorage.setItem(cfg.chaveConfirmado, JSON.stringify(dados)); } catch { /* modo privado */ }
      location.href = cfg.confirmacao;
    },
  });
}

async function depoisDoEnvio() {
  for (let i = 0; i < TENTATIVAS; i++) {
    const { token, emAnalise, repetir } = await trocar();
    if (emAnalise) break;
    if (token) {
      try { return await mostrarAgenda(token); } catch { break; } // módulo não carregou: análise
    }
    if (!repetir) break;
    await new Promise((ok) => setTimeout(ok, ESPERA_MS));
  }
  mostrarTela('tela-analise');
}

const btn = form.querySelector('button[type=submit]');
const falha = $('f-falha');
let enviando = false;

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (enviando) return;
  falha.hidden = true;
  if (!validate()) return;
  enviando = true;
  const textoBotao = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Enviando...';
  form.setAttribute('aria-busy', 'true');
  track('form_submit_attempt', { form: cfg.formulario });

  // text/plain evita preflight CORS; no-cors entrega com resposta opaca.
  fetch(G_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body: JSON.stringify(collect()),
    keepalive: true,
  }).then(() => {
    // Conversão: o mesmo event_id do CAPI deduplica o Pixel (padrão da obrigada.html).
    track('generate_lead', { event_id: EVENT_ID, form: cfg.formulario });
    try { fbq('track', 'Lead', {}, { eventID: EVENT_ID }); } catch { /* bloqueador */ }
    return depoisDoEnvio();
  }).catch(() => {
    track('form_submit_error', { form: cfg.formulario });
    enviando = false;
    btn.disabled = false;
    btn.textContent = textoBotao;
    form.removeAttribute('aria-busy');
    falha.hidden = false;
  });
});

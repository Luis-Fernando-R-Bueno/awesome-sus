// Radar SUS: procura novidades em fontes oficiais e gera um relatório em Markdown.
// Usado pelo workflow .github/workflows/radar.yml. Não tem dependências: roda com Node 20 ou mais novo.
//
// Duas formas de busca:
// 1. Notícias do Ministério da Saúde: lê a listagem mensal de notícias e guarda as dos últimos
//    RADAR_DAYS dias que citam temas da lista (saúde digital, dados, sistemas, normas, LGPD...).
// 2. Páginas monitoradas: guarda os links de páginas oficiais sem data (como a de guias da ANPD)
//    e avisa quando aparece um link novo. O estado fica em RADAR_STATE_DIR entre as execuções.
//
// Nada entra no README automaticamente: o relatório vira uma issue para alguém avaliar.

import { mkdir, readFile, writeFile, appendFile } from 'node:fs/promises';
import { join } from 'node:path';

const DAYS = Number(process.env.RADAR_DAYS ?? 8);
const STATE_DIR = process.env.RADAR_STATE_DIR ?? 'radar-state';
const OUTPUT = process.env.RADAR_OUTPUT ?? 'radar-report.md';
const REPO_URL = `https://github.com/${process.env.GITHUB_REPOSITORY ?? 'Luis-Fernando-R-Bueno/awesome-sus'}`;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

const NEWS_BASE = 'https://www.gov.br/saude/pt-br/assuntos/noticias';
const MONTHS = ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const NEWS_PAGE_SIZE = 30;
const NEWS_MAX_PAGES = 4;

// Temas que interessam à lista. Comparados sem acentos e em minúsculas, no chapéu, título, resumo e tags.
const KEYWORDS = [
  'saude digital', 'sus digital', 'meu sus digital', 'transformacao digital', 'dados abertos', 'dados pessoais',
  'dados em saude', 'dados de saude', 'dados do sus', 'analise de dados', 'gestao de dados', 'plataforma', 'painel',
  'sistema de informacao', 'sistemas de informacao', 'aplicativo', 'datasus', 'rnds', 'rede nacional de dados',
  'seidigi', 'tabnet', 'sigtap', 'cnes', 'e-sus', 'prontuario', 'lgpd', 'protecao de dados', 'privacidade',
  'inteligencia artificial', 'interoperabilidade', 'telessaude', 'telemedicina', 'faturamento', 'tabela sus',
  'portaria', 'regulacao', 'ciberseguranca', 'seguranca da informacao', 'tecnologia da informacao', 'inovacao',
];

// Páginas oficiais sem data. "match" decide quais links da página interessam.
const PAGES = [
  {
    id: 'anpd-materiais',
    name: 'Guias e publicações da ANPD',
    url: 'https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes',
    match: /\/materiais-educativos-e-publicacoes\/./,
  },
  {
    id: 'anpd-regulamentacoes',
    name: 'Regulamentações da ANPD',
    url: 'https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd',
    match: /resolu/i,
  },
  {
    id: 'seidigi',
    name: 'Secretaria de Informação e Saúde Digital (SEIDIGI)',
    url: 'https://www.gov.br/saude/pt-br/composicao/seidigi',
    match: /\/seidigi\/./,
  },
  {
    id: 'saes-drac-sistemas',
    name: 'Sistemas da Atenção Especializada (SAES/DRAC)',
    url: 'https://www.gov.br/saude/pt-br/composicao/saes/drac/sistemas',
    match: /^https?:\/\/(?!www\.gov\.br)[^/]*\.(saude|datasus)\.gov\.br/,
  },
  {
    id: 'ppsi-arquivos',
    name: 'Guias e modelos do PPSI 2.0',
    url: 'https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0/arquivos',
    match: /\/ppsi-2\.0\/arquivos\/./,
  },
];

const normalize = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

const decode = (text) => text
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&nbsp;/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&amp;/g, '&');

const clean = (html) => decode(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

// Escapa o texto que vai dentro de um link em Markdown.
const md = (text) => text.replace(/([[\]\\])/g, '\\$1');

const formatDate = (date) => date.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });

async function fetchText(url, tries = 3) {
  let lastError;
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const response = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(40_000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.text();
    } catch (error) {
      lastError = error;
      if (attempt < tries) await new Promise((resolve) => setTimeout(resolve, 5_000 * attempt));
    }
  }
  throw lastError;
}

// Notícias de uma página da listagem mensal do Ministério da Saúde, da mais nova para a mais antiga.
function parseNewsListing(html) {
  return html.split('<div class="conteudo">').slice(1).map((block) => {
    const link = block.match(/<h2 class="titulo">\s*<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    const date = block.match(/<span class="data">\s*(\d{2})\/(\d{2})\/(\d{4})/);
    if (!link || !date) return null;
    const description = block.match(/<span> - <\/span>([\s\S]*?)<\/span>/);
    const subtitle = block.match(/class="subtitulo-noticia">([\s\S]*?)<\/div>/);
    const tags = [...block.matchAll(/rel="tag"[^>]*>([^<]+)</g)].map((m) => clean(m[1]));
    return {
      url: link[1],
      title: clean(link[2]),
      date: new Date(Date.UTC(Number(date[3]), Number(date[2]) - 1, Number(date[1]), 12)),
      description: description ? clean(description[1]) : '',
      subtitle: subtitle ? clean(subtitle[1]) : '',
      tags,
    };
  }).filter(Boolean);
}

async function collectNews(since, failures) {
  const now = new Date();
  const months = [now, new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 15))];
  const found = new Map();

  for (const month of months) {
    const base = `${NEWS_BASE}/${month.getUTCFullYear()}/${MONTHS[month.getUTCMonth()]}`;
    for (let page = 0; page < NEWS_MAX_PAGES; page++) {
      const url = page === 0 ? base : `${base}?b_start:int=${page * NEWS_PAGE_SIZE}`;
      let items;
      try {
        items = parseNewsListing(await fetchText(url));
      } catch (error) {
        failures.push(`Notícias do Ministério da Saúde (${base}): ${error.message}`);
        break;
      }
      for (const item of items) {
        if (item.date < since) continue;
        const haystack = normalize([item.subtitle, item.title, item.description, ...item.tags].join(' '));
        const topics = KEYWORDS.filter((keyword) => haystack.includes(keyword));
        if (topics.length > 0) found.set(item.url, { ...item, topics });
      }
      // A listagem vem da mais nova para a mais antiga: se a página já chegou antes da data de corte, para.
      if (items.length < NEWS_PAGE_SIZE || items.some((item) => item.date < since)) break;
    }
  }

  return [...found.values()].sort((a, b) => b.date - a.date);
}

function extractLinks(html, page) {
  const links = new Map();
  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    let url;
    try {
      url = new URL(decode(match[1]), page.url);
    } catch {
      continue;
    }
    url.hash = '';
    const href = url.toString();
    if (!page.match.test(href) || links.has(href)) continue;
    const text = clean(match[2]) || decodeURIComponent(url.pathname.split('/').filter(Boolean).pop() ?? href);
    links.set(href, text);
  }
  return links;
}

async function watchPages(state, failures) {
  const changes = [];
  const baselines = [];

  for (const page of PAGES) {
    let links;
    try {
      links = extractLinks(await fetchText(page.url), page);
    } catch (error) {
      failures.push(`${page.name} (${page.url}): ${error.message}`);
      continue;
    }
    // Uma página que voltou sem nenhum link provavelmente mudou de formato ou estava fora do ar:
    // não sobrescreve o estado, para não acusar tudo como novo na próxima vez.
    if (links.size === 0) {
      failures.push(`${page.name} (${page.url}): nenhum link encontrado, a página pode ter mudado de formato`);
      continue;
    }
    const previous = state[page.id];
    if (previous) {
      const known = new Set(previous);
      const added = [...links].filter(([href]) => !known.has(href));
      if (added.length > 0) changes.push({ page, added });
    } else {
      baselines.push(page);
    }
    state[page.id] = [...links.keys()].sort();
  }

  return { changes, baselines };
}

function buildReport({ since, news, changes, baselines, failures }) {
  const lines = [
    `Novidades encontradas em fontes oficiais desde ${formatDate(since)}.`,
    '',
    `**Nada aqui entra na lista automaticamente.** Para cada item, veja se ele serve a uma das três frentes (LGPD, desenvolvimento de software ou páginas e ferramentas oficiais do SUS). Se servir, adicione a referência ao README seguindo o [CONTRIBUTING](${REPO_URL}/blob/main/docs/CONTRIBUTING.md), com o link oficial da ferramenta ou da norma, e não o da notícia.`,
    '',
  ];

  if (news.length > 0) {
    lines.push('## Notícias do Ministério da Saúde', '');
    for (const item of news) {
      const label = item.subtitle ? ` (${item.subtitle})` : '';
      lines.push(`- [ ] **${formatDate(item.date)}** · [${md(item.title)}](${item.url})${label}`);
      if (item.description) lines.push(`  ${item.description}`);
      lines.push(`  _Temas: ${item.topics.join(', ')}_`);
    }
    lines.push('');
  }

  if (changes.length > 0) {
    lines.push('## Páginas oficiais com links novos', '');
    for (const { page, added } of changes) {
      lines.push(`### [${md(page.name)}](${page.url})`, '');
      for (const [href, text] of added) lines.push(`- [ ] [${md(text)}](${href})`);
      lines.push('');
    }
  }

  if (baselines.length > 0) {
    lines.push('## Páginas monitoradas pela primeira vez', '');
    lines.push('Os links atuais destas páginas foram guardados. A partir da próxima execução, só os links novos aparecem aqui.', '');
    for (const page of baselines) lines.push(`- [${md(page.name)}](${page.url})`);
    lines.push('');
  }

  if (failures.length > 0) {
    lines.push('## Fontes que não responderam', '');
    lines.push('Estas fontes não foram verificadas nesta execução. Se a falha se repetir, confira o endereço no navegador e atualize `.github/scripts/radar.mjs`.', '');
    for (const failure of failures) lines.push(`- ${failure}`);
    lines.push('');
  }

  lines.push('---', '', `Gerado pelo workflow [Radar SUS](${REPO_URL}/blob/main/.github/workflows/radar.yml). Depois de avaliar os itens, feche esta issue.`);
  return lines.join('\n');
}

async function main() {
  const since = new Date(Date.now() - DAYS * 24 * 60 * 60 * 1000);
  const failures = [];

  await mkdir(STATE_DIR, { recursive: true });
  const statePath = join(STATE_DIR, 'pages.json');
  let state = {};
  try {
    state = JSON.parse(await readFile(statePath, 'utf8'));
  } catch {
    // Primeira execução, ou o cache expirou: as páginas monitoradas ganham uma nova linha de base.
  }

  const news = await collectNews(since, failures);
  const { changes, baselines } = await watchPages(state, failures);
  await writeFile(statePath, `${JSON.stringify(state, null, 2)}\n`);

  const report = buildReport({ since, news, changes, baselines, failures });
  await writeFile(OUTPUT, `${report}\n`);

  const found = news.length > 0 || changes.length > 0;
  const added = changes.reduce((total, change) => total + change.added.length, 0);
  console.log(`Notícias: ${news.length} · Links novos: ${added} · Linhas de base: ${baselines.length} · Falhas: ${failures.length}`);
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `found=${found}\n`);
}

await main();

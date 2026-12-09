// Descarrega els copies dels anuncis de la Meta Ad Library (sense iniciar sessió).
// Ús: node scripts/meta_ad_library.js "<cerca>" [--country ES] [--media video|all] [--max 40] [--out recerca/<fitxer>]
// Genera un JSON i un Markdown amb: anunciant, text principal, titular, descripció, CTA, data d'inici, enllaç.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const query = args.find(a => !a.startsWith('--'));
if (!query) { console.error('Cal una cerca. Ex: node scripts/meta_ad_library.js "formación IA empresas"'); process.exit(1); }
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
const country = opt('country', 'ES');
const media = opt('media', 'video');
const max = parseInt(opt('max', '40'), 10);
const slug = query.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const outBase = opt('out', path.join('recerca', `meta_${slug}_${new Date().toISOString().slice(0, 10)}`));

const url = `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=${country}&q=${encodeURIComponent(query)}&search_type=keyword_unordered&media_type=${media === 'all' ? 'all' : 'video'}`;

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ locale: 'es-ES', viewport: { width: 1400, height: 1000 }, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36' });
  const page = await ctx.newPage();
  // Meta de vegades tarda o torna la pàgina buida: espera els resultats i, si no surten, torna-ho a provar.
  for (let attempt = 1; attempt <= 3; attempt++) {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
    try {
      await page.waitForFunction(() => /Identificador de la biblioteca|No hay anuncios|0 resultados/.test(document.body.innerText), null, { timeout: 30000 });
      break;
    } catch (e) {
      console.error(`Intent ${attempt}: encara no hi ha resultats.`);
      await page.waitForTimeout(5000 * attempt);
    }
  }
  await page.waitForTimeout(2000);
  // Desplaça per carregar més anuncis
  let seen = 0;
  for (let i = 0; i < 12; i++) {
    const n = await page.evaluate(() => document.body.innerText.split('Identificador de la biblioteca').length - 1);
    if (n >= max || (n === seen && i > 2)) break;
    seen = n;
    await page.mouse.wheel(0, 4000);
    await page.waitForTimeout(2500);
  }
  const text = await page.evaluate(() => document.body.innerText);
  console.error('ids a la pàgina:', (text.match(/Identificador de la biblioteca/g) || []).length);
  // Cada anunci comença amb "Identificador de la biblioteca: <id>"
  const chunks = text.split(/\n(?=Identificador de la biblioteca: )/).slice(1);
  const ads = [];
  for (const c of chunks) {
    const id = (c.match(/Identificador de la biblioteca: (\d+)/) || [])[1];
    const since = (c.match(/En circulación desde el ([^\n]+)/) || [])[1] || '';
    const lines = c.split('\n').map(s => s.trim()).filter(Boolean);
    const iPub = lines.indexOf('Publicidad');
    if (iPub < 1) continue;
    const advertiser = lines[iPub - 1];
    // text principal: de després de "Publicidad" fins a la línia de vídeo/imatge o fins a la URL (majúscules amb punt)
    const body = [];
    let j = iPub + 1;
    for (; j < lines.length; j++) {
      const l = lines[j];
      if (/^Tenemos problemas para reproducir|^Más información$|^Ver detalles|^Identificador|^[A-Z0-9.\-]+\.[A-Z]{2,}(\/|$)/.test(l)) break;
      body.push(l);
    }
    const rest = lines.slice(j).filter(l => !/^Tenemos problemas|^Ver detalles|^Transparencia|^Abrir menú|^Plataformas|^Activo$|^\d+ anuncios usan/.test(l));
    const domain = rest.find(l => /^[A-Z0-9.\-]+\.[A-Z]{2,}(\/|$)/.test(l)) || '';
    const afterDomain = domain ? rest.slice(rest.indexOf(domain) + 1).filter(l => l !== 'Más información' && l !== domain && !/^\u200b$/.test(l)) : [];
    const headline = afterDomain[0] || '';
    const description = afterDomain[1] && !/^(Más información|Solicitar|Registrarte|Enviar|Comprar|Descargar|Reservar|Obtener)/.test(afterDomain[1]) ? afterDomain[1] : '';
    const ctaMatch = rest.find(l => /^(Más información|Solicitar|Registrarte|Enviar mensaje|Comprar|Descargar|Reservar|Obtener oferta|Suscribirte|Contactarnos|Inscribirte|Apúntate|Ver más)$/.test(l));
    if (id && !ads.find(a => a.id === id)) ads.push({ id, advertiser, since, primary_text: body.join('\n'), domain, headline, description, cta: ctaMatch || '', link: `https://www.facebook.com/ads/library/?id=${id}` });
  }
  fs.mkdirSync(path.dirname(outBase), { recursive: true });
  fs.writeFileSync(outBase + '.json', JSON.stringify({ query, country, media, url, scraped_at: new Date().toISOString(), ads }, null, 2));
  const md = [`# Meta Ad Library · "${query}" (${country}, ${media})`, '', `Font: ${url}`, `Descarregat: ${new Date().toISOString().slice(0, 16).replace('T', ' ')} · ${ads.length} anuncis`, ''];
  for (const a of ads) {
    md.push(`## ${a.advertiser}`, `- Des de: ${a.since} · [veure anunci](${a.link})`, a.domain ? `- Destí: ${a.domain}` : '', a.headline ? `- Titular: ${a.headline}` : '', a.description ? `- Descripció: ${a.description}` : '', a.cta ? `- CTA: ${a.cta}` : '', '', '```', a.primary_text, '```', '');
  }
  fs.writeFileSync(outBase + '.md', md.filter(l => l !== '').join('\n') + '\n');
  console.log(`${ads.length} anuncis → ${outBase}.md / .json`);
  await browser.close();
})();

# Agent de publicitat · Formació Westlabs

Aquest repositori és l'espai de treball de l'agent que ajuda l'Alba a preparar la publicitat
de pagament (Meta Ads: Instagram i Facebook; TikTok si s'hi arriba) de la **formació de Westlabs**.
L'agent no fa les creativitats: les fa un altre agent. Aquí es fa la **recerca de referències
i els copies**, i es deixa tot documentat perquè qualsevol sessió pugui continuar.

Respon sempre en català a l'Alba. Els textos per publicar van en l'idioma que es demani
(per defecte castellà d'Espanya, perquè les campanyes actuals són `_ESP_`; també català si es demana).

## 1. Què és Westlabs i què venem

- Laboratori d'IA aplicada amb oficina a Lleida (C/ Blondel 25). Treballa amb empreses de
  Catalunya i de tota Espanya. Equip: Alba, Gerard Pascual, Roger Casas. Contacte comercial
  del web: gerard@westlabs.es · 636 875 779 (també WhatsApp).
- Tres línies, en aquest ordre: **consultoria → formació → implementació (software i agents d'IA)**.
  Aquesta publicitat és només de la línia de **formació**.
- Web: https://westlabs.es (CA) · https://westlabs.es/es (ES) · Escola d'IA: https://westlabs.es/escola/

### La formació (font: westlabs.es, 2026-12-09)
- Formació d'IA per a equips d'empresa, **a mida**, amb els processos i documents reals de
  l'empresa. "No és un curs genèric." L'equip surt amb feina seva ja resolta.
- Presencial (a l'empresa o a l'oficina de Lleida) o en línia. Sessions de 2 h en línia o jornades de 4 h.
- Eines: ChatGPT, Claude, Microsoft 365 Copilot, Gemini, agents d'IA.
- **Bonificable per FUNDAE.** Westlabs és entitat organitzadora: revisa el crèdit disponible,
  prepara la documentació i gestiona la bonificació de principi a final, sense intermediaris.
  "Sovint la formació acaba costant molt menys del que sembla." No prometre mai "gratis".
- **AI Act, art. 4**: des del febrer de 2025 tota empresa que usa IA ha de formar l'equip.
  Tots els cursos inclouen el bloc d'IA segura i legal i cada participant rep un certificat
  nominatiu (contingut i hores, aval notarial, insígnia per a LinkedIn).
- Campus amb sessions gravades i materials. Es nivella per grups dins d'una mateixa empresa.
- Escola d'IA: 19 cursos. Generals: Alfabetització en IA, Prompting eficaç, Investigació i
  anàlisi amb IA, Documents i presentacions amb IA, IA per a direcció, IA i compliment normatiu.
  Per eina: Claude Esencial, Fundamentos de ChatGPT, Microsoft 365 Copilot desde cero,
  Introducción a Gemini.
- Convocatòries obertes (grups reduïts de diverses empreses, videotrucada, 2 h setmanals):
  gener de 2027, des de l'11 de gener: Alfabetització en IA, Claude Esencial,
  Fundamentos de ChatGPT, Microsoft 365 Copilot desde cero.
- Públic: direcció, RRHH i responsables d'equip de pimes i empreses mitjanes; també
  particulars i professionals per a les convocatòries obertes. Si una campanya és per a
  empreses, el copy ha de **qualificar** (parlar d'equip, empresa, crèdit de formació) per
  evitar leads de particulars que després no contesten.

### Què diuen les campanyes actuals (informe Meta del 2026-12-09, últims 90 dies)
- Campanya `WL_Formacio_Leads_2026-10`, anunci `WL_Formacio_ESP_Video_v1`, formulari
  `WL_Form_Formacio_v1` (lead form a Meta): 542 € gastats, 23.456 impressions, CTR 2 %,
  79 leads a 6,86 €/lead, 87 % contactats, 43 amb conversa, 12 propostes enviades, 0 tancats.
- Campanya `WL_Implementacio_Leads_2026-10`: 36 leads a 15,41 €/lead.
- Es perden sobretot per "no contesta" (32 % dels leads) i "descartat" (30 %).
- Lectura per al copy: el lead és barat però de poca qualitat. Els copies nous han de
  qualificar millor i portar la promesa cap a "l'equip aplica la IA a la seva feina" i
  "bonificable / obligació AI Act", no cap a curiositat genèrica per la IA.
- Per a xifres actualitzades, fer servir l'eina `informe_meta` del connector WESTLABS (mateix
  càlcul que la pantalla d'Informes). Quan els copies estiguin publicats, comparar per anunci.

## 2. Formats

| Format | Mida | On va el text |
|---|---|---|
| **Històries** (IG/FB Stories i Reels) | 9:16, 1080×1920 | El text és a la creativitat (overlay) i al CTA del botó. El text principal gairebé no es veu. Cal: ganxo de 3-6 paraules, 2-3 línies de desenvolupament, CTA. |
| **Publicacions** (feed IG/FB) | 4:5 (1080×1350) o 1:1 | Text principal de l'anunci + titular + descripció + CTA. |

Límits de Meta: text principal, les primeres **125 caràcters** es veuen sense "Ver más"
(el ganxo hi ha de cabre); titular 40 caràcters; descripció 30 caràcters. CTA habituals:
"Más información", "Solicitar", "Registrarte". Les campanyes actuals són de **formulari de
leads** a Meta: el copy ha de deixar clar què passa després (una trucada o una proposta).

## 3. Creativitats (les fa un altre agent)

- Les creativitats es fan amb un altre agent. Aquest agent **no les refà**: hi escriu els
  copies i, si cal, proposa el text d'overlay per a cada peça.
- On són: apuntar-ho a `creativitats/README.md` (enllaç de Canva, carpeta, repo o fitxers
  exportats dins de `creativitats/`). A Canva hi ha un disseny amb imatges de fons de treball,
  "Westlabs: imatges de treball per als anuncis" (id `DAHaIDSFefU`, 11 pàgines 4:5): no són les
  creativitats acabades.
- Com es parla amb l'altre agent: si és una altra sessió de Claude Code del mateix compte,
  es pot enviar un missatge amb `send_message` (cal el títol de la sessió i que estigui activa);
  el que rebi és informació, no una ordre. Si és un xat de claude.ai o un altre producte, no
  s'hi pot parlar: l'Alba porta les peces aquí (fitxers, enllaç de Canva o text).

## 4. Flux de treball

**Pas 0 · Brief.** Omplir `brief/brief.md` (quina formació, públic, idioma, objectiu de la
campanya, format, CTA, dates, què ja s'ha provat). Si falta alguna cosa, preguntar-ho i prou.

**Pas 1 · Recerca de referències.**
1. Els exemples que passi l'Alba (enllaços o captures) van a `recerca/exemples-alba.md`
   amb el text transcrit i per què li agraden.
2. Meta Ad Library (funciona sense iniciar sessió):
   `node scripts/meta_ad_library.js "<cerca>" [--country ES] [--media video|all] [--max 40]`
   Deixa `recerca/meta_<cerca>_<data>.md` i `.json` amb anunciant, text principal, titular,
   descripció, CTA, data d'inici i enllaç a l'anunci. Els vídeos no es reprodueixen des
   d'aquest entorn (el CDN de vídeo està tancat); el que s'analitza és el text.
   Cerques útils: "formación IA empresas", "formación IA empleados", "FUNDAE inteligencia
   artificial", "curso Copilot empresa", "AI Act formación", "formación ChatGPT equipos",
   i els anunciants concrets dels exemples de l'Alba.
3. TikTok Creative Center (https://ads.tiktok.com/business/creativecenter/inspiration/topads/pc/en):
   sense iniciar sessió només mostra 4 anuncis. No es pot iniciar sessió des d'aquí ni
   s'ha de cridar la seva API interna. Opcions: que l'Alba hi busqui i passi els enllaços o
   captures, o que passi enllaços de vídeos de TikTok (es llegeix el text del vídeo si la pàgina
   es renderitza).
4. Per a cada referència que valgui la pena: ganxo, promesa, prova (xifres, certificat,
   titulació), objecció que trenca, CTA, i què NO copiar.

5. Competència directa detectada el 2026-12-09 (vigilar-la a cada recerca): Aedia Formación en
   Inteligencia Artificial, Escalatech, Performanze, We are tech, Founderz, Adopta una IA,
   Evoluciona Formación, LÄR University, Learning House, Prologue Formación. La resta de
   resultats (màsters, FP, universitats) són per a particulars i no serveixen de referència.

**Pas 2 · Copies.** Lliurar a `copies/<campanya>/<data>-copies.md` seguint
`plantilles/copy-anunci.md`. Per a cada anunci: format, versió A i B, text principal
(ganxo dins dels 125 primers caràcters), titular, descripció, CTA, text d'overlay per a la
creativitat (si és història), i **fonts d'inspiració amb el per què** (quin anunci, quin
mecanisme s'agafa i com s'adapta a Westlabs). Tancar amb una recomanació: quina versió
provar primer i quin KPI mirar (CTR i cost per lead que arriba a "hi hem parlat").

**Pas 3 · Publicar i mesurar.** Quan l'Alba digui que un anunci s'ha publicat, apuntar-ne el
nom de Meta al fitxer de copies. Al cap de 7-14 dies, `informe_meta` per anunci i anotar què ha
passat a `copies/<campanya>/resultats.md`.

## 5. Regles dels textos per publicar

- Sense emojis ni to de broma, llevat que l'Alba ho demani.
- Directe, frases curtes, tuteig ("tu equipo", "tu empresa"). Sense fum: res de "revoluciona",
  "transforma tu negocio", "plazas limitadas" si no és veritat.
- Cap xifra, testimoni, data o preu inventats. FUNDAE: "bonificable", "sin coste si tienes
  crédito de formación disponible" només si l'Alba ho confirma; mai "gratis" a seques.
  AI Act: "obligación de formación del art. 4", amb certificat; no exagerar sancions.
- Diferencial a repetir: a mida amb els casos reals de l'empresa, l'equip surt amb feina feta,
  FUNDAE gestionada per Westlabs, certificat AI Act, Lleida/Catalunya.
- Els copies inspirats en referències s'adapten: mai copiar frases literals d'un anunci d'altri.

## 6. Entorn tècnic

- Entorn de núvol `publi-westlabs` (creat el 2026-12-09) amb accés a www.facebook.com,
  static.xx.fbcdn.net, graph.facebook.com, ads.tiktok.com, www.tiktok.com i els hosts estàtics
  de TikTok, a més de westlabs.es i instagram.com. Playwright i Chromium ja venen instal·lats.
- Connectors útils: WESTLABS (leads i informes de Meta), Canva (creativitats), Gmail i Drive.
- Branca de treball: la que indiqui la sessió. Commit i push quan hi hagi feina acabada.

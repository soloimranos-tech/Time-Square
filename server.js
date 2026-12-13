// Times Square: demo-backend
// Simuleert ERP (catalogus, voorraad), CRM (klantprofiel) en AI-chatbot.
const express = require('express');
const fs = require('fs');
const path = require('path');
const os = require('os');
const QRCode = require('qrcode');

const app = express();
app.use(express.json({ limit: '5mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// ---------- Simulatie ERP: productcatalogus (apparaten die klanten kunnen registreren) ----------
const CATALOG = [
  {
    serial: 'TS-PULSE5-0042', qr: 'TSQR-PULSE5-0042', model: 'Times Square Pulse 5', category: 'Smartwatch',
    purchaseDate: '2025-12-14', warrantyMonths: 24, latestSoftware: '3.3',
    specs: ['1,4" AMOLED-scherm', 'GPS en hartslag/SpO2', '5 dagen batterij', 'Waterdicht tot 50 m'],
    telemetry: { battery: 84, software: '3.2', cycles: 412, sensorsOk: true }
  },
  {
    serial: 'TS-FIT2-0188', qr: 'TSQR-FIT2-0188', model: 'Times Square Fit Band 2', category: 'Activity tracker',
    purchaseDate: '2024-03-02', warrantyMonths: 24, latestSoftware: '2.9',
    specs: ['Slaaptracking', 'Stappen en hartslag', '10 dagen batterij'],
    telemetry: { battery: 71, software: '2.9', cycles: 690, sensorsOk: false }
  },
  {
    serial: 'TS-SPORT-0917', qr: 'TSQR-SPORT-0917', model: 'Times Square Sport Pro', category: 'Sporthorloge',
    purchaseDate: '2026-06-20', warrantyMonths: 24, latestSoftware: '4.1',
    specs: ['Multiband GPS', 'Strava-integratie', 'Herstelanalyse'],
    telemetry: { battery: 97, software: '4.0', cycles: 63, sensorsOk: true }
  }
];

const PRODUCTS = [
  { id: 'p1', name: 'Sportband Flex', price: 29.95, stock: 42, fits: ['Smartwatch', 'Sporthorloge'] },
  { id: 'p2', name: 'Snellader USB-C', price: 24.5, stock: 17, fits: ['Smartwatch', 'Sporthorloge', 'Activity tracker'] },
  { id: 'p3', name: 'Vervangbatterij Pulse 5', price: 39.0, stock: 8, fits: ['Smartwatch'] }
];

const STATUSES = ['Ontvangen', 'Beoordeling', 'Reparatie', 'Verzending', 'Afgerond'];

// ---------- Database (JSON-bestand) ----------
function freshDb() {
  const now = new Date().toISOString();
  const d = CATALOG[0];
  return {
    user: { id: 'u1', name: 'Sanne', language: 'nl', email: 'sanne@example.com' },
    devices: [{
      id: 'd1', serial: d.serial, model: d.model, category: d.category, purchaseDate: d.purchaseDate,
      warrantyMonths: d.warrantyMonths, specs: d.specs, latestSoftware: d.latestSoftware,
      ...d.telemetry, registeredVia: 'qr', registeredAt: now
    }],
    tickets: [],
    notifications: [
      { id: 'n1', type: 'software', title: 'Software-update beschikbaar', text: 'Versie 3.3 is beschikbaar voor je Times Square Pulse 5, inclusief een beveiligingsfix.', createdAt: now, read: false }
    ],
    counters: { ticket: 20400, notif: 1, device: 1 }
  };
}

// Elke bezoeker (telefoon) krijgt een eigen demo-omgeving, herkend aan een willekeurig id uit de browser.
function loadStore() {
  try { const s = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); if (s && s.visitors) return s; } catch { /* nieuw */ }
  return { visitors: {} };
}
function saveDb() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify(store));
  } catch { /* alleen-lezen schijf: dan blijft de demo in het geheugen werken */ }
}
let store = loadStore();
let db; // de omgeving van de bezoeker die nu een request doet (handlers zijn synchroon)

function visitorId(req) {
  return String(req.get('x-visitor') || 'demo').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'demo';
}
function dbFor(id) {
  if (!store.visitors[id]) {
    const keys = Object.keys(store.visitors);
    if (keys.length >= 500) delete store.visitors[keys[0]]; // oudste weggooien
    store.visitors[id] = freshDb();
  }
  return store.visitors[id];
}
app.use('/api', (req, res, next) => { req.visitorId = visitorId(req); db = dbFor(req.visitorId); next(); });

function notify(type, title, text) {
  db.counters.notif += 1;
  db.notifications.unshift({ id: 'n' + db.counters.notif, type, title, text, createdAt: new Date().toISOString(), read: false });
}

// ---------- Unieke functionaliteit: Wearable Lifecycle Coach ----------
function healthFor(device) {
  const batteryScore = device.battery;
  const sensorScore = device.sensorsOk ? 100 : 55;
  const softwareScore = device.software === device.latestSoftware ? 100 : 70;
  const usageScore = Math.max(0, 100 - device.cycles / 10);
  const score = Math.round(0.5 * batteryScore + 0.2 * sensorScore + 0.15 * softwareScore + 0.15 * usageScore);

  // Voorspelling: batterij gaat gemiddeld ~0,5%-punt per maand achteruit (hoger bij veel laadcycli)
  const degradationPerMonth = device.cycles > 500 ? 0.8 : 0.5;
  let monthsLeft = Math.round((device.battery - 80) / degradationPerMonth);
  const replaceNow = device.battery <= 80;
  if (monthsLeft < 0) monthsLeft = 0;
  const confidence = device.cycles > 100 ? 'gemiddeld' : 'laag';

  const tips = [];
  if (device.battery < 90) tips.push('Laad op tussen 20% en 80% om de batterij langer gezond te houden.');
  if (device.software !== device.latestSoftware) tips.push(`Update naar versie ${device.latestSoftware}: bevat batterij-optimalisaties en beveiligingsfixes.`);
  if (!device.sensorsOk) tips.push('Een sensor geeft afwijkende waarden. Voer de diagnose uit of meld een probleem.');
  tips.push('Laad niet in extreme hitte of kou; dat versnelt slijtage.');

  const label = score >= 85 ? 'Uitstekend' : score >= 70 ? 'Goed' : score >= 55 ? 'Aandacht nodig' : 'Actie nodig';
  return {
    score, label,
    factors: {
      batterij: Math.round(batteryScore),
      sensoren: sensorScore,
      software: softwareScore,
      gebruik: Math.round(usageScore)
    },
    prediction: replaceNow
      ? { replaceNow: true, text: 'Je batterij is onder de 80% gezakt en aan vervanging toe.', confidence }
      : { replaceNow: false, months: monthsLeft, text: `Je batterij is naar verwachting over ca. ${monthsLeft} maanden aan vervanging toe.`, confidence },
    tips
  };
}

function warrantyInfo(device) {
  const end = new Date(device.purchaseDate);
  end.setMonth(end.getMonth() + device.warrantyMonths);
  return { warrantyUntil: end.toISOString().slice(0, 10), inWarranty: end >= new Date() };
}

function decorate(device) {
  return { ...device, ...warrantyInfo(device), health: healthFor(device) };
}

function impactFor() {
  const repairs = db.tickets.filter(t => t.type === 'Reparatie' && t.status === 'Afgerond').length;
  return { repairs, co2Kg: +(repairs * 8.4).toFixed(1), eWasteKg: +(repairs * 0.12).toFixed(2), note: 'Indicatieve berekening: vermeden productie van een nieuw apparaat.' };
}

// ---------- API ----------
app.get('/api/me', (req, res) => {
  const unread = db.notifications.filter(n => !n.read).length;
  res.json({ user: db.user, unread });
});

app.get('/api/devices', (req, res) => res.json(db.devices.map(decorate)));

app.get('/api/devices/:id', (req, res) => {
  const d = db.devices.find(x => x.id === req.params.id);
  if (!d) return res.status(404).json({ error: 'Apparaat niet gevonden.' });
  res.json({ ...decorate(d), impact: impactFor() });
});

// Simulatie van apparaten "in de buurt" (Bluetooth/NFC) en QR-codes op de verpakking
app.get('/api/nearby', (req, res) => {
  const registered = new Set(db.devices.map(d => d.serial));
  res.json(CATALOG.filter(c => !registered.has(c.serial)).map(c => ({ model: c.model, serial: c.serial, qr: c.qr })));
});

app.post('/api/devices/register', (req, res) => {
  const { method, code } = req.body || {};
  const input = String(code || '').trim().toUpperCase();
  if (!input) return res.status(400).json({ error: 'Geen code of serienummer ingevoerd.' });
  const item = CATALOG.find(c => c.qr.toUpperCase() === input || c.serial.toUpperCase() === input);
  if (!item) return res.status(404).json({ error: 'We herkennen deze code niet. Controleer het serienummer of neem contact op met de klantenservice.' });
  if (db.devices.some(d => d.serial === item.serial)) return res.status(409).json({ error: 'Dit apparaat is al geregistreerd.' });

  db.counters.device += 1;
  const device = {
    id: 'd' + db.counters.device, serial: item.serial, model: item.model, category: item.category,
    purchaseDate: item.purchaseDate, warrantyMonths: item.warrantyMonths, specs: item.specs,
    latestSoftware: item.latestSoftware, ...item.telemetry, registeredVia: method || 'handmatig',
    registeredAt: new Date().toISOString()
  };
  db.devices.push(device);

  const h = healthFor(device);
  if (device.software !== device.latestSoftware) notify('software', 'Software-update beschikbaar', `Versie ${device.latestSoftware} is beschikbaar voor je ${device.model}.`);
  if (h.prediction.replaceNow) notify('batterij', 'Batterij aan vervanging toe', `De batterij van je ${device.model} staat op ${device.battery}%. Plan een reparatie of bestel een vervangbatterij.`);
  notify('registratie', 'Apparaat geregistreerd', `${device.model} is toegevoegd aan je account.`);
  saveDb();
  res.status(201).json(decorate(device));
});

app.post('/api/devices/:id/tradein', (req, res) => {
  const d = db.devices.find(x => x.id === req.params.id);
  if (!d) return res.status(404).json({ error: 'Apparaat niet gevonden.' });
  const base = d.category === 'Smartwatch' ? 140 : d.category === 'Sporthorloge' ? 220 : 40;
  const value = Math.max(15, Math.round(base * (d.battery / 100) * (d.sensorsOk ? 1 : 0.7)));
  res.json({ value, repairAdvice: d.battery <= 80 ? 'Een batterijvervanging is voordeliger dan een nieuw apparaat.' : 'Je apparaat is nog in goede staat, inruilen is niet nodig.' });
});

app.get('/api/products', (req, res) => {
  const cats = new Set(db.devices.map(d => d.category));
  res.json(PRODUCTS.filter(p => p.fits.some(f => cats.has(f))).map(p => ({ ...p, reason: 'Past bij jouw apparaten' })));
});

// Diagnose (simulatie): batterij, verbinding, sensor, synchronisatie
app.post('/api/diagnose', (req, res) => {
  const { deviceId, problem } = req.body || {};
  const d = db.devices.find(x => x.id === deviceId);
  if (!d) return res.status(404).json({ error: 'Apparaat niet gevonden.' });
  let result;
  switch (problem) {
    case 'batterij':
      result = d.battery <= 80
        ? { ok: false, summary: `Batterijgezondheid ${d.battery}%: onder de drempel van 80%.`, steps: ['Herstart je apparaat.', 'Gebruik de originele lader.', 'Als het probleem blijft: vervanging van de batterij.'] }
        : { ok: true, summary: `Batterijgezondheid ${d.battery}% is goed.`, steps: ['Zet de batterijbesparing aan en sluit apps die op de achtergrond draaien.'] };
      break;
    case 'sensor':
      result = d.sensorsOk
        ? { ok: true, summary: 'Alle sensoren geven normale waarden.', steps: ['Reinig de achterkant van het horloge en draag het iets strakker.'] }
        : { ok: false, summary: 'De hartslagsensor geeft afwijkende waarden.', steps: ['Reinig de sensor.', 'Herstart het apparaat.', 'Blijft het probleem? Meld het als reparatie.'] };
      break;
    case 'verbinding':
      result = { ok: true, summary: 'Bluetooth-verbinding is stabiel.', steps: ['Zet Bluetooth uit en weer aan op je telefoon.', 'Verwijder en koppel het apparaat opnieuw.'] };
      break;
    case 'synchronisatie':
      result = { ok: true, summary: 'Laatste synchronisatie is gelukt.', steps: ['Trek het dashboard omlaag om handmatig te synchroniseren.'] };
      break;
    default:
      result = { ok: false, summary: 'Geen automatische diagnose beschikbaar voor dit type.', steps: [] };
  }
  res.json(result);
});

// Tickets (garantie / reparatie / technisch)
app.get('/api/tickets', (req, res) => res.json(db.tickets));
app.get('/api/tickets/:id', (req, res) => {
  const t = db.tickets.find(x => x.id === req.params.id);
  if (!t) return res.status(404).json({ error: 'Verzoek niet gevonden.' });
  res.json(t);
});

app.post('/api/tickets', (req, res) => {
  const { deviceId, problem, type, description, attachments, diagnosis } = req.body || {};
  const d = db.devices.find(x => x.id === deviceId);
  if (!d) return res.status(400).json({ error: 'Kies een apparaat.' });
  if (!problem) return res.status(400).json({ error: 'Kies het type probleem.' });
  if (!description || String(description).trim().length < 5) return res.status(400).json({ error: 'Geef een korte omschrijving van het probleem (minimaal 5 tekens).' });
  const w = warrantyInfo(d);
  db.counters.ticket += 1;
  const now = new Date().toISOString();
  const expected = new Date(Date.now() + 10 * 86400000).toISOString().slice(0, 10);
  const ticket = {
    id: 'RP-' + db.counters.ticket, deviceId: d.id, deviceModel: d.model, serial: d.serial,
    problem, type: type || 'Reparatie', description: String(description).slice(0, 1000),
    attachments: (attachments || []).slice(0, 5), diagnosis: diagnosis || null,
    inWarranty: w.inWarranty, status: 'Ontvangen', expectedDate: expected,
    history: [{ status: 'Ontvangen', at: now, note: 'Je verzoek is ontvangen en gekoppeld aan je apparaat.' }],
    createdAt: now
  };
  db.tickets.unshift(ticket);
  notify('ticket', `Verzoek ${ticket.id} ontvangen`, `Je ${ticket.type.toLowerCase()}verzoek voor ${d.model} is ontvangen.`);
  saveDb();
  res.status(201).json(ticket);
});

// Demo-knop: simuleert de servicemedewerker/het reparatiecentrum die de status bijwerkt
const NOTES = {
  Beoordeling: 'Een medewerker beoordeelt je verzoek.',
  Reparatie: 'Je apparaat wordt gerepareerd, de batterij of sensor wordt vervangen.',
  Verzending: 'Je apparaat is onderweg naar je terug.',
  Afgerond: 'Je verzoek is afgerond. Bedankt voor je geduld!'
};
app.post('/api/tickets/:id/advance', (req, res) => {
  const t = db.tickets.find(x => x.id === req.params.id);
  if (!t) return res.status(404).json({ error: 'Verzoek niet gevonden.' });
  const i = STATUSES.indexOf(t.status);
  if (i >= STATUSES.length - 1) return res.status(409).json({ error: 'Dit verzoek is al afgerond.' });
  const next = STATUSES[i + 1];
  t.status = next;
  t.history.push({ status: next, at: new Date().toISOString(), note: NOTES[next] });
  notify('ticket', `Update ${t.id}: ${next}`, NOTES[next]);
  if (next === 'Afgerond' && t.type === 'Reparatie') {
    const dev = db.devices.find(x => x.id === t.deviceId);
    if (dev) { dev.battery = Math.max(dev.battery, 96); dev.sensorsOk = true; }
  }
  saveDb();
  res.json(t);
});

// Notificaties
app.get('/api/notifications', (req, res) => res.json(db.notifications));
app.post('/api/notifications/read', (req, res) => {
  db.notifications.forEach(n => { n.read = true; });
  saveDb();
  res.json({ ok: true });
});

// Chatbot (regelgebaseerde simulatie van de AI-assistent met CRM-context)
app.post('/api/chat', (req, res) => {
  const msg = String((req.body && req.body.message) || '').toLowerCase();
  const device = db.devices[0];
  const name = db.user.name;
  const actions = [];
  let reply;

  if (!msg.trim()) {
    reply = 'Stel gerust een vraag, bijvoorbeeld over je batterij, garantie of een reparatie.';
  } else if (/(mens|medewerker|live|bel)/.test(msg)) {
    reply = `Geen probleem ${name}. Ik zet je door naar een servicemedewerker. Alles wat we hebben besproken gaat mee. Wachttijd: ca. 3 minuten. (Demo: live chat of terugbelverzoek)`;
    actions.push({ label: 'Terugbelverzoek', action: 'callback' });
  } else if (/(batterij|accu|leeg|oplad)/.test(msg)) {
    if (device) {
      const h = healthFor(device);
      reply = `Ik zie dat de batterij van je ${device.model} op ${device.battery}% gezondheid staat. ${h.prediction.text} Tip: ${h.tips[0]}`;
      actions.push({ label: 'Health Score bekijken', go: 'device', id: device.id });
      actions.push({ label: 'Probleem melden', go: 'report' });
    } else {
      reply = 'Registreer eerst een apparaat, dan kan ik de batterijstatus voor je bekijken.';
    }
  } else if (/(garantie)/.test(msg)) {
    if (device) {
      const w = warrantyInfo(device);
      reply = `Je ${device.model} heeft garantie tot ${w.warrantyUntil}. ${w.inWarranty ? 'Een reparatie is dus gratis, mits het geen gebruikersschade is.' : 'De garantie is verlopen; reparatie is tegen kosten.'}`;
      actions.push({ label: 'Probleem melden', go: 'report' });
    } else reply = 'Registreer eerst een apparaat om je garantie te zien.';
  } else if (/(update|software|firmware)/.test(msg)) {
    if (device) {
      const needs = device.software !== device.latestSoftware;
      reply = needs
        ? `Er is een update naar versie ${device.latestSoftware} beschikbaar voor je ${device.model} (nu v${device.software}). Open de horloge-app en tik op "Software-update".`
        : `Je ${device.model} draait al op de nieuwste versie (v${device.software}).`;
    } else reply = 'Registreer eerst een apparaat.';
  } else if (/(reparat|kapot|defect|status|ticket|verzoek)/.test(msg)) {
    const t = db.tickets[0];
    reply = t
      ? `Je meest recente verzoek ${t.id} heeft status "${t.status}". Verwachte afronding: ${t.expectedDate}.`
      : 'Je hebt nog geen openstaande verzoeken. Wil je een probleem melden?';
    actions.push({ label: t ? 'Verzoek bekijken' : 'Probleem melden', go: t ? 'ticket' : 'report', id: t && t.id });
  } else if (/(bestel|koop|accessoire|band|lader)/.test(msg)) {
    reply = 'Je kunt accessoires en onderdelen in de app bestellen, met actuele voorraad uit ons systeem. Voor jouw apparaat raad ik de Sportband Flex of de Snellader aan. (Bestellen zit niet in deze demo, zie roadmap.)';
  } else if (/(duurzaam|inruil|co2|milieu)/.test(msg)) {
    reply = 'Repareren of refurbishen is vaak duurzamer dan vervangen. In de Health Score zie je wat je bespaart en wat jouw apparaat nog waard is bij inruil.';
    if (device) actions.push({ label: 'Naar Health Score', go: 'device', id: device.id });
  } else {
    reply = `Dat weet ik niet zeker, ${name}. Ik kan helpen met batterij, garantie, updates, reparaties en bestellingen. Of ik zet je door naar een medewerker.`;
    actions.push({ label: 'Medewerker spreken', action: 'human' });
  }
  res.json({ reply, actions });
});

app.post('/api/reset', (req, res) => {
  store.visitors[req.visitorId] = freshDb();
  saveDb();
  res.json({ ok: true });
});

// ---------- Delen: QR-code zodat anderen de app op hun telefoon kunnen openen ----------
function lanUrls(port) {
  const out = [];
  for (const list of Object.values(os.networkInterfaces())) {
    for (const i of list || []) if (i.family === 'IPv4' && !i.internal) out.push(`http://${i.address}:${port}`);
  }
  return out;
}
function shareUrl(req) {
  if (process.env.PUBLIC_URL) return process.env.PUBLIC_URL.replace(/\/$/, '');
  const host = req.get('host') || '';
  if (/^(localhost|127\.0\.0\.1)(:|$)/.test(host)) {
    const l = lanUrls(PORT)[0];
    if (l) return l;
  }
  const proto = req.get('x-forwarded-proto') || req.protocol;
  return `${proto}://${host}`;
}
app.get('/share', async (req, res) => {
  const url = shareUrl(req);
  const svg = await QRCode.toString(url, { type: 'svg', margin: 1, width: 260 });
  res.type('html').send(`<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Times Square: open op je telefoon</title>
<style>body{font-family:system-ui,sans-serif;background:#0e1a2b;color:#f2f5fa;display:flex;flex-direction:column;align-items:center;padding:32px;text-align:center}
.qr{background:#fff;padding:14px;border-radius:16px;margin:20px 0;line-height:0}a{color:#f2b84b;font-size:20px;word-break:break-all}p{max-width:420px;color:#9fb0c8}</style></head>
<body><h1>Times Square</h1><p>Scan de QR-code met de camera van je telefoon om de demo te openen.</p>
<div class="qr">${svg}</div><a href="${url}">${url}</a>
<p>Staat je telefoon op hetzelfde wifi-netwerk? Dan werkt dit direct. Anders is een online link nodig (zie README).</p></body></html>`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', async () => {
  console.log(`\nTimes Square draait op http://localhost:${PORT}`);
  const urls = process.env.PUBLIC_URL ? [process.env.PUBLIC_URL] : lanUrls(PORT);
  if (urls.length) {
    console.log('\nOpen op je telefoon (zelfde wifi) of laat anderen deze QR-code scannen:');
    for (const u of urls) console.log('  ' + u);
    try { console.log(await QRCode.toString(urls[0], { type: 'terminal', small: true })); } catch { /* geen QR */ }
    console.log(`Of open http://localhost:${PORT}/share voor een grote QR-code op je scherm.\n`);
  }
});

// Lê o calendário (iCal) do anúncio no Airbnb e grava SÓ as datas ocupadas em
// site/disponibilidade.json. Código de reserva, telefone e qualquer outro dado
// do hóspede ficam de fora: o arquivo gerado é público.
//
// Uso: ICAL_URL="https://www.airbnb.com.br/calendar/ical/....ics?t=..." node scripts/atualizar.mjs

import { writeFile, mkdir } from "node:fs/promises";

const url = process.env.ICAL_URL;
if (!url) {
  console.error("Falta a variável ICAL_URL (link de exportação do calendário do Airbnb).");
  process.exit(1);
}

const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (apto-1102 disponibilidade)" } });
if (!res.ok) {
  console.error(`O Airbnb respondeu HTTP ${res.status}.`);
  process.exit(1);
}

// "Desdobra" as linhas longas do formato iCal (continuações começam com espaço).
const ics = (await res.text()).replace(/\r?\n[ \t]/g, "");
if (!ics.includes("BEGIN:VCALENDAR")) {
  console.error("A resposta não parece um calendário iCal.");
  process.exit(1);
}

const toISO = (d) => `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`;
const ocupado = [];
for (const [, body] of ics.matchAll(/BEGIN:VEVENT([\s\S]*?)END:VEVENT/g)) {
  const ini = body.match(/^DTSTART(?:;[^:\r\n]*)?:(\d{8})/m);
  const fim = body.match(/^DTEND(?:;[^:\r\n]*)?:(\d{8})/m);
  if (ini && fim) ocupado.push([toISO(ini[1]), toISO(fim[1])]); // fim = dia de saída (noite livre)
}
ocupado.sort((a, b) => a[0].localeCompare(b[0]));

await mkdir(new URL("../site/", import.meta.url), { recursive: true });
await writeFile(
  new URL("../site/disponibilidade.json", import.meta.url),
  JSON.stringify({ atualizado: new Date().toISOString(), ocupado }, null, 2) + "\n"
);
console.log(`OK: ${ocupado.length} período(s) ocupado(s).`);

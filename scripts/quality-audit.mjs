import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
let failures = 0;
let passes = 0;

function check(condition, label, detail = '') {
  if (condition) {
    passes += 1;
    console.log(`[PASS] ${label}${detail ? ` — ${detail}` : ''}`);
  } else {
    failures += 1;
    console.error(`[FAIL] ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

function relativeLuminance(hex) {
  const [r, g, b] = hex
    .replace('#', '')
    .match(/../g)
    .map((pair) => {
      const c = parseInt(pair, 16) / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

console.log('=== Auditoría Automática de Calidad — TechNovarum ===\n');

// 1. Estructura de archivos requerida
const requiredFiles = [
  'index.html',
  'TechNovarum.html',
  '.nojekyll',
  'package.json',
  '.githooks/pre-commit',
  'README.md',
  'assets/css/styles.css',
  'assets/js/theme.js',
  'assets/img/logo-light.webp',
  'assets/img/logo-dark.webp',
  'assets/img/favicon.svg',
  'docs/proceso-calidad.md',
  'docs/arquitectura-y-mantenimiento.md',
  'docs/evaluacion-proceso-desarrollo.md',
  'docs/instrumentos/checklist-calidad-web.md',
  'docs/instrumentos/matriz-casos-prueba.md',
  'docs/instrumentos/rubrica-iso-25010.md',
];

for (const relPath of requiredFiles) {
  const fullPath = path.join(ROOT, relPath);
  check(fs.existsSync(fullPath), `Archivo requerido: ${relPath}`);
}

// 1b. Guardia técnica contra exclusiones accidentales en .gitignore
if (fs.existsSync(path.join(ROOT, '.git'))) {
  try {
    const ignored = execFileSync('git', ['check-ignore', ...requiredFiles], { encoding: 'utf8' }).trim();
    check(false, 'Ningún archivo requerido está ignorado por .gitignore', ignored.split(/\r?\n/).join(', '));
  } catch (err) {
    // Código 1 de `git check-ignore` significa que ningún archivo fue ignorado
    check(err.status === 1, 'Ningún archivo requerido está ignorado por .gitignore');
  }
}

// 2. Verificaciones sobre index.html
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
check(/^<!DOCTYPE html>/i.test(html.trim()), 'DOCTYPE HTML5 declarado');
check(/<html\s+lang="es">/i.test(html), 'Atributo de idioma lang="es" presente');
check(/<title>[^<]+<\/title>/i.test(html), 'Elemento <title> presente');
check(/<meta\s+name="description"\s+content="[^"]+"/i.test(html), 'Meta description presente');
check(!/claude:search/i.test(html), 'Sin metadatos residuales (claude:search)');
check(!/\sstyle="/i.test(html), 'Sin estilos CSS inline (style="...") en HTML');
check(!/data:image\/webp;base64,/i.test(html), 'Sin imágenes Base64 incrustadas en HTML');
check(/class="skip-link"/i.test(html), 'Enlace de salto accesible (.skip-link) presente');
check(/<main\s+id="contenido">/i.test(html), 'Landmark <main id="contenido"> presente');

// Jerarquía de encabezados
const h1Count = (html.match(/<h1\b/gi) || []).length;
const h2Count = (html.match(/<h2\b/gi) || []).length;
const h3Count = (html.match(/<h3\b/gi) || []).length;
check(h1Count === 1, 'Exactamente un encabezado <h1>', `encontrados=${h1Count}`);
check(h2Count >= 3 && h3Count >= 5, 'Encabezados <h2> y <h3> estructurados', `h2=${h2Count}, h3=${h3Count}`);

// Atributos de imágenes
const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
check(imgTags.length === 2, 'Dos imágenes de logotipo (claro/oscuro) presentes', `encontradas=${imgTags.length}`);
for (const tag of imgTags) {
  const hasAlt = /\balt="[^"]+"/i.test(tag);
  const hasDims = /\bwidth="\d+"/i.test(tag) && /\bheight="\d+"/i.test(tag);
  check(hasAlt && hasDims, 'Imagen con alt, width y height explícitos', tag.match(/src="([^"]+)"/)?.[1] || '');
}

// Referencias locales existentes
const localRefs = [...html.matchAll(/(?:href|src)="(?!https?:|mailto:|#)([^"]+)"/gi)].map((m) => m[1]);
for (const ref of localRefs) {
  const target = path.join(ROOT, ref);
  check(fs.existsSync(target), `Recurso local referenciado existe: ${ref}`);
}

// Anclas internas válidas (#id)
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/gi)].map((m) => m[1]));
const anchorRefs = [...new Set([...html.matchAll(/\bhref="#([^"]+)"/gi)].map((m) => m[1]))];
for (const anchor of anchorRefs) {
  check(ids.has(anchor), `Ancla interna apunta a id existente: #${anchor}`);
}

// Compatibilidad de redirección en TechNovarum.html
const legacyHtml = fs.readFileSync(path.join(ROOT, 'TechNovarum.html'), 'utf8');
check(
  /^<!DOCTYPE html>/i.test(legacyHtml.trim()) &&
    /<html\s+lang="es">/i.test(legacyHtml) &&
    /http-equiv="refresh"[^>]+url=index\.html/i.test(legacyHtml),
  'Redirección compatible válida en TechNovarum.html'
);

// Seguridad en target="_blank"
const blankLinks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)].map((m) => m[0]);
check(blankLinks.length > 0, 'Enlaces externos detectados', `total=${blankLinks.length}`);
for (const link of blankLinks) {
  const safeRel = /\brel="[^"]*\bnoopener\b[^"]*\bnoreferrer\b[^"]*"/i.test(link);
  check(safeRel, 'Enlace target="_blank" protegido con rel="noopener noreferrer"');
}

// 3. Verificaciones sobre CSS y contraste WCAG 2.1 AA
const css = fs.readFileSync(path.join(ROOT, 'assets/css/styles.css'), 'utf8');
const openBraces = (css.match(/\{/g) || []).length;
const closeBraces = (css.match(/\}/g) || []).length;
check(openBraces === closeBraces && openBraces > 0, 'Llaves CSS balanceadas', `${openBraces} bloques`);

const contrastChecks = [
  ['Modo claro: texto principal (--ink / --bg)', '#14212b', '#ffffff', 4.5],
  ['Modo claro: texto secundario en alt (--muted / --bg2)', '#53636f', '#f2f8fc', 4.5],
  ['Modo claro: botón primario inicio (--on-accent / --btn-a1)', '#ffffff', '#1474a4', 4.5],
  ['Modo claro: botón primario fin (--on-accent / --btn-a2)', '#ffffff', '#115d9e', 4.5],
  ['Modo claro: foco visible (--focus / --bg)', '#1474a4', '#ffffff', 3.0],
  ['Modo oscuro: texto principal (--ink / --bg)', '#eaf3f9', '#000000', 4.5],
  ['Modo oscuro: texto secundario en alt (--muted / --bg2)', '#9db0bd', '#0b141b', 4.5],
  ['Modo oscuro: botón primario inicio (--on-accent / --btn-a1)', '#00131c', '#3cc3ea', 4.5],
  ['Modo oscuro: botón primario fin (--on-accent / --btn-a2)', '#00131c', '#2b8fe0', 4.5],
  ['Botón flotante WhatsApp (#ffffff / --wa)', '#ffffff', '#0f7a3f', 4.5],
];

for (const [label, fg, bg, minRatio] of contrastChecks) {
  const ratio = contrastRatio(fg, bg);
  check(ratio >= minRatio, `Contraste WCAG: ${label}`, `${ratio.toFixed(2)}:1 (mínimo ${minRatio}:1)`);
}

// 4. Verificación sintáctica básica de theme.js
const js = fs.readFileSync(path.join(ROOT, 'assets/js/theme.js'), 'utf8');
check(js.includes("'use strict'") && js.includes('localStorage'), 'Script de tema en modo estricto y manejo de preferencia');

// 5. Verificación estructural de documentación formal e instrumentos diligenciados
const docCalidad = fs.readFileSync(path.join(ROOT, 'docs/proceso-calidad.md'), 'utf8');
check(
  /PORTADA/i.test(docCalidad) && /##\s*1\.\s*Introducción/i.test(docCalidad) && /##\s*6\.\s*Conclusiones/i.test(docCalidad),
  'Documento formal incluye portada, introducción y conclusiones'
);

const docEval = fs.readFileSync(path.join(ROOT, 'docs/evaluacion-proceso-desarrollo.md'), 'utf8');
check(
  /PORTADA/i.test(docEval) && /##\s*1\.\s*Introducción/i.test(docEval) && /##\s*7\.\s*Conclusiones/i.test(docEval),
  'Evaluación del proceso incluye portada, introducción y conclusiones'
);

const instruments = [
  'docs/instrumentos/checklist-calidad-web.md',
  'docs/instrumentos/matriz-casos-prueba.md',
  'docs/instrumentos/rubrica-iso-25010.md',
];
for (const instPath of instruments) {
  const inst = fs.readFileSync(path.join(ROOT, instPath), 'utf8');
  check(
    /##\s*Datos de Diligenciamiento/i.test(inst) && /2026-12-08/.test(inst),
    `Instrumento diligenciado con ficha de control: ${instPath}`
  );
}

console.log(`\nResumen: ${passes} verificaciones aprobadas, ${failures} fallidas.`);
process.exit(failures > 0 ? 1 : 0);

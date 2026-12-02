const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const HEX_REGEX = /^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/;

// Chaves proibidas por causarem regressão visual ou serem inválidas
const BANNED_COLOR_KEYS = new Set([
  'editor.selectionForeground',
  'editor.border',
  'menubar.selectionBorder',
  'statusBar.debuggingBorder',
]);

// Chaves estruturais modernas fora do schema padrão do VS Code, mas usadas intencionalmente
const INTENTIONAL_CUSTOM_KEYS = new Set([
  'surface.border',
  'extensionButton.border',
]);

// Pares críticos de leitura: [foreground, background, baseBackgroundOpcional, contrasteMínimo]
const CONTRAST_PAIRS = [
  ['editor.foreground', 'editor.background', null, 7.0],
  ['editor.foreground', 'editor.selectionBackground', 'editor.background', 4.5],
  ['editor.foreground', 'editor.lineHighlightBackground', 'editor.background', 7.0],
  ['editorLineNumber.activeForeground', 'editorGutter.background', null, 7.0],
  ['editorLineNumber.foreground', 'editorGutter.background', null, 3.0],
  ['tab.activeForeground', 'tab.activeBackground', null, 4.5],
  ['tab.inactiveForeground', 'tab.inactiveBackground', null, 4.5],
  ['sideBar.foreground', 'sideBar.background', null, 4.5],
  ['list.activeSelectionForeground', 'list.activeSelectionBackground', 'sideBar.background', 4.5],
  ['list.inactiveSelectionForeground', 'list.inactiveSelectionBackground', 'sideBar.background', 4.5],
  ['terminal.foreground', 'terminal.background', null, 7.0],
  ['terminal.foreground', 'terminal.selectionBackground', 'terminal.background', 4.5],
  ['statusBar.foreground', 'statusBar.background', null, 7.0],
  ['button.foreground', 'button.background', null, 7.0],
  ['input.foreground', 'input.background', null, 7.0],
  ['editorError.foreground', 'editor.background', null, 4.5],
  ['editorWarning.foreground', 'editor.background', null, 4.5],
  ['editorInfo.foreground', 'editor.background', null, 4.5],
];

const errors = [];
function fail(msg) {
  errors.push(msg);
}

// 1. Detector de chaves duplicadas por objeto JSON
function findDuplicateKeys(rawJson) {
  const duplicates = [];
  const stack = [];
  let i = 0;

  while (i < rawJson.length) {
    const ch = rawJson[i];
    if (ch === '{') {
      stack.push(new Set());
      i++;
    } else if (ch === '}') {
      stack.pop();
      i++;
    } else if (ch === '"') {
      let str = '';
      i++;
      while (i < rawJson.length) {
        if (rawJson[i] === '\\') {
          str += rawJson.slice(i, i + 2);
          i += 2;
        } else if (rawJson[i] === '"') {
          i++;
          break;
        } else {
          str += rawJson[i++];
        }
      }
      let j = i;
      while (j < rawJson.length && /\s/.test(rawJson[j])) j++;
      if (rawJson[j] === ':' && stack.length > 0) {
        const currentScope = stack[stack.length - 1];
        if (currentScope.has(str)) duplicates.push(str);
        else currentScope.add(str);
      }
    } else {
      i++;
    }
  }
  return duplicates;
}

// 2. Matemática de cor e contraste WCAG
function parseHex(hex) {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
    a: clean.length === 8 ? parseInt(clean.slice(6, 8), 16) / 255 : 1,
  };
}

function composite(fg, bg) {
  return {
    r: Math.round(fg.r * fg.a + bg.r * (1 - fg.a)),
    g: Math.round(fg.g * fg.a + bg.g * (1 - fg.a)),
    b: Math.round(fg.b * fg.a + bg.b * (1 - fg.a)),
    a: 1,
  };
}

function relativeLuminance({ r, g, b }) {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(fgHex, bgHex, baseHex = null) {
  let bg = parseHex(bgHex);
  if (baseHex) bg = composite(bg, parseHex(baseHex));
  const fg = composite(parseHex(fgHex), bg);
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

// 3. Validação individual de cada arquivo de tema
function validateThemeFile(relPath) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    fail(`[Arquivo ausente] ${relPath} não encontrado.`);
    return null;
  }

  const raw = fs.readFileSync(fullPath, 'utf8');
  const dupes = findDuplicateKeys(raw);
  if (dupes.length > 0) {
    fail(`[${relPath}] Chaves duplicadas detectadas: ${[...new Set(dupes)].join(', ')}`);
  }

  let data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    fail(`[${relPath}] JSON inválido: ${err.message}`);
    return null;
  }

  const colors = data.colors || {};
  for (const [key, value] of Object.entries(colors)) {
    if (BANNED_COLOR_KEYS.has(key)) {
      fail(`[${relPath}] Chave proibida presente: "${key}"`);
    }
    if (typeof value !== 'string' || !HEX_REGEX.test(value)) {
      fail(`[${relPath}] Hexadecimal inválido em "${key}": "${value}"`);
    }
  }

  // Checa se as chaves customizadas intencionais não foram removidas acidentalmente
  for (const requiredKey of INTENTIONAL_CUSTOM_KEYS) {
    if (!(requiredKey in colors)) {
      fail(`[${relPath}] Chave estrutural obrigatória ausente: "${requiredKey}"`);
    }
  }

  // Valida hexadecimais dentro de tokenColors
  for (const rule of data.tokenColors || []) {
    const { foreground, background } = rule.settings || {};
    if (foreground && !HEX_REGEX.test(foreground)) {
      fail(`[${relPath}] Hex inválido em tokenColors (${rule.name}): ${foreground}`);
    }
    if (background && !HEX_REGEX.test(background)) {
      fail(`[${relPath}] Hex inválido em tokenColors (${rule.name}): ${background}`);
    }
  }

  // Auditoria de contraste WCAG
  for (const [fgKey, bgKey, baseKey, minRatio] of CONTRAST_PAIRS) {
    if (!colors[fgKey] || !colors[bgKey]) continue;
    const ratio = contrastRatio(colors[fgKey], colors[bgKey], baseKey ? colors[baseKey] : null);
    if (ratio < minRatio) {
      fail(
        `[${relPath}] Contraste insuficiente: ${fgKey} (${colors[fgKey]}) sobre ${bgKey} (${colors[bgKey]}) = ${ratio.toFixed(2)}:1 (mínimo ${minRatio}:1)`
      );
    }
  }

  return data;
}

// 4. Execução principal e paridade entre variantes
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const themeEntries = pkg.contributes?.themes || [];

if (themeEntries.length === 0) {
  fail('[package.json] Nenhum tema registrado em contributes.themes.');
}

const loadedThemes = new Map();
for (const entry of themeEntries) {
  const parsed = validateThemeFile(entry.path);
  if (parsed) loadedThemes.set(entry.path, parsed);
}

// Verifica sincronia estrutural entre Ozurac.json e Ozurac-Soft.json
const baseTheme = loadedThemes.get('./themes/Ozurac.json') || loadedThemes.get('Ozurac.json');
const softTheme = loadedThemes.get('./themes/Ozurac-Soft.json') || loadedThemes.get('Ozurac-Soft.json');

if (baseTheme && softTheme) {
  const baseKeys = Object.keys(baseTheme.colors);
  const softKeys = Object.keys(softTheme.colors);

  const missingInSoft = baseKeys.filter((k) => !(k in softTheme.colors));
  const extraInSoft = softKeys.filter((k) => !(k in baseTheme.colors));

  if (missingInSoft.length || extraInSoft.length) {
    fail(
      `[Sincronia] Ozurac-Soft.json está dessincronizado com Ozurac.json (faltando: ${missingInSoft.length}, sobrando: ${extraInSoft.length}). Rode npm run build:soft.`
    );
  }

  if (relativeLuminance(parseHex(softTheme.colors['editor.background'])) <= relativeLuminance(parseHex(baseTheme.colors['editor.background']))) {
    fail('[Sincronia] Ozurac-Soft.json não está mais claro que Ozurac.json em editor.background.');
  }
}

// 5. Integridade de release (ícone e CHANGELOG)
if (pkg.icon && !fs.existsSync(path.join(ROOT, pkg.icon))) {
  fail(`[package.json] Ícone não encontrado no disco: ${pkg.icon}`);
}

const changelogPath = path.join(ROOT, 'CHANGELOG.md');
if (fs.existsSync(changelogPath)) {
  const changelog = fs.readFileSync(changelogPath, 'utf8');
  if (!changelog.includes(`## [${pkg.version}]`)) {
    fail(`[CHANGELOG.md] Nenhuma entrada encontrada para a versão atual "${pkg.version}" (esperado: ## [${pkg.version}]).`);
  }
}

// Resultado final
if (errors.length > 0) {
  console.error(`\n❌ Validação falhou com ${errors.length} erro(s):\n`);
  for (const err of errors) console.error(`  • ${err}`);
  console.error('');
  process.exit(1);
}

console.log(`✅ Validação aprovada (${loadedThemes.size} tema(s), ${Object.keys(baseTheme?.colors || {}).length} chaves auditadas).`);
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const HEX_REGEX = /^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/;
const STRICT_MODE = process.argv.includes('--strict');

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

// Pares críticos de interface auditados por contraste perceptual APCA (|Lc|):
// [foreground, background, baseBackgroundOpcional, minFailLc, minWarnLc]
const UI_CONTRAST_PAIRS = [
  // Tier 1 — Leitura contínua principal (|Lc| >= 60)
  ['editor.foreground', 'editor.background', null, 60, 75],
  ['editor.foreground', 'editor.selectionBackground', 'editor.background', 60, 65],
  ['editor.foreground', 'editor.lineHighlightBackground', 'editor.background', 60, 75],
  ['editorLineNumber.activeForeground', 'editorGutter.background', null, 60, 75],
  ['list.activeSelectionForeground', 'list.activeSelectionBackground', 'sideBar.background', 60, 60],
  ['terminal.foreground', 'terminal.background', null, 60, 75],
  ['terminal.foreground', 'terminal.selectionBackground', 'terminal.background', 60, 60],
  ['statusBar.foreground', 'statusBar.background', null, 60, 70],
  ['statusBar.debuggingForeground', 'statusBar.debuggingBackground', null, 60, 75],
  ['button.foreground', 'button.background', null, 60, 75],
  ['input.foreground', 'input.background', null, 60, 70],
  ['editorSuggestWidget.foreground', 'editorSuggestWidget.background', null, 60, 75],
  ['editorSuggestWidget.foreground', 'editorSuggestWidget.selectedBackground', 'editorSuggestWidget.background', 60, 70],
  ['editorWidget.foreground', 'editorWidget.background', null, 60, 70],
  ['editorHoverWidget.foreground', 'editorHoverWidget.background', null, 60, 75],
  ['menu.foreground', 'menu.background', null, 60, 70],
  ['quickInput.foreground', 'quickInput.background', null, 60, 70],
  ['commandCenter.activeForeground', 'commandCenter.activeBackground', null, 60, 70],
  ['inlineChat.foreground', 'inlineChat.background', null, 60, 75],

  // Tier 2 — Controles interativos, diagnósticos e acentos esmeralda
  ['activityBar.foreground', 'activityBar.background', null, 55, 60],
  ['activityBar.inactiveForeground', 'activityBar.background', null, 32, 36],
  ['badge.foreground', 'badge.background', null, 60, 65],
  ['activityBarBadge.foreground', 'activityBarBadge.background', null, 60, 70],
  ['tab.activeForeground', 'tab.activeBackground', null, 32, 35],
  ['tab.inactiveForeground', 'tab.inactiveBackground', null, 32, 35],
  ['sideBar.foreground', 'sideBar.background', null, 32, 35],
  ['list.inactiveSelectionForeground', 'list.inactiveSelectionBackground', 'sideBar.background', 35, 40],
  ['list.focusForeground', 'list.focusBackground', 'sideBar.background', 45, 50],
  ['list.hoverForeground', 'list.hoverBackground', 'sideBar.background', 32, 35],
  ['menu.selectionForeground', 'menu.selectionBackground', 'menu.background', 32, 35],
  ['menubar.selectionForeground', 'menubar.selectionBackground', 'titleBar.activeBackground', 32, 35],
  ['quickInputList.focusForeground', 'quickInputList.focusBackground', 'quickInput.background', 32, 35],
  ['commandCenter.foreground', 'commandCenter.background', null, 35, 40],
  ['editorError.foreground', 'editor.background', null, 45, 50],
  ['editorWarning.foreground', 'editor.background', null, 55, 65],
  ['editorInfo.foreground', 'editor.background', null, 45, 50],
  ['statusBarItem.remoteForeground', 'statusBarItem.remoteBackground', null, 32, 35],
  ['statusBarItem.prominentForeground', 'statusBarItem.prominentBackground', null, 55, 60],
  ['statusBarItem.errorForeground', 'statusBarItem.errorBackground', null, 45, 50],
  ['statusBarItem.warningForeground', 'statusBarItem.warningBackground', null, 55, 65],
  ['statusBarItem.offlineForeground', 'statusBarItem.offlineBackground', null, 32, 35],
  ['descriptionForeground', 'editor.background', null, 40, 45],
  ['textPreformat.foreground', 'textPreformat.background', 'editor.background', 35, 38],
  ['textLink.foreground', 'editor.background', null, 32, 35],
  ['textLink.activeForeground', 'editor.background', null, 55, 60],
  ['inlineEdit.gutterIndicator.primaryForeground', 'inlineEdit.gutterIndicator.primaryBackground', 'inlineEdit.gutterIndicator.background', 60, 75],
  ['inlineEdit.gutterIndicator.secondaryForeground', 'inlineEdit.gutterIndicator.secondaryBackground', null, 60, 65],
  ['inlineEdit.gutterIndicator.successfulForeground', 'inlineEdit.gutterIndicator.successfulBackground', null, 60, 65],
  ['testing.coverCountBadgeForeground', 'testing.coverCountBadgeBackground', null, 55, 60],
  ['chat.slashCommandForeground', 'chat.slashCommandBackground', 'chat.requestBackground', 55, 60],

  // Tier 3 — Elementos auxiliares e discretos
  ['editorLineNumber.foreground', 'editorGutter.background', null, 20, 24],
  ['editor.placeholder.foreground', 'editor.background', null, 22, 26],
  ['editorGhostText.foreground', 'editor.background', null, 22, 26],
  ['editorInlayHint.foreground', 'editorInlayHint.background', null, 20, 24],
  ['editorInlayHint.typeForeground', 'editorInlayHint.background', null, 22, 25],
  ['editorInlayHint.parameterForeground', 'editorInlayHint.background', null, 22, 25],
];

// Escopos de sintaxe intencionalmente discretos (comentários e pontuação)
const SUBTLE_SYNTAX_SCOPES = new Set([
  'comment',
  'comment.block',
  'string.quoted.docstring',
  'string.quoted.docstring.multi',
  'punctuation.definition.quote.begin.markdown',
  'punctuation.definition.tag',
  'punctuation.separator',
  'punctuation.accessor',
  'punctuation.terminator',
]);

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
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

// 2. Matemática de cor, composição alfa e contraste perceptual APCA-W3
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

function rgbToHex({ r, g, b }) {
  const toHex = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function relativeLuminance({ r, g, b }) {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Calcula contraste perceptual APCA-W3 (0.0.98G-4g).
 * Retorna |Lc| (módulo da leveza perceptual, onde texto claro sobre escuro gera valores negativos).
 */
function apcaContrast(fgRgb, bgRgb) {
  const linearize = (c) => Math.pow(c / 255, 2.4);
  let Ytxt =
    0.2126729 * linearize(fgRgb.r) +
    0.7151522 * linearize(fgRgb.g) +
    0.072175 * linearize(fgRgb.b);
  let Ybg =
    0.2126729 * linearize(bgRgb.r) +
    0.7151522 * linearize(bgRgb.g) +
    0.072175 * linearize(bgRgb.b);

  // Soft clamp para níveis próximos ao preto OLED
  const blkThrs = 0.022;
  const blkClmp = 1.414;
  if (Ytxt < blkThrs) Ytxt += Math.pow(blkThrs - Ytxt, blkClmp);
  if (Ybg < blkThrs) Ybg += Math.pow(blkThrs - Ybg, blkClmp);

  if (Math.abs(Ybg - Ytxt) < 0.0005) return 0;

  let sapc;
  let output;
  if (Ybg > Ytxt) {
    sapc = (Math.pow(Ybg, 0.56) - Math.pow(Ytxt, 0.57)) * 1.14;
    output = sapc < 0.1 ? 0 : sapc - 0.027;
  } else {
    sapc = (Math.pow(Ybg, 0.65) - Math.pow(Ytxt, 0.62)) * 1.14;
    output = sapc > -0.1 ? 0 : sapc + 0.027;
  }

  return Math.abs(output * 100);
}

function measurePair(colors, fgKey, bgKey, baseKey = null) {
  let bg = parseHex(colors[bgKey]);
  if (baseKey && colors[baseKey]) {
    bg = composite(bg, parseHex(colors[baseKey]));
  }
  const fg = composite(parseHex(colors[fgKey]), bg);
  return {
    lc: apcaContrast(fg, bg),
    effectiveFg: rgbToHex(fg),
    effectiveBg: rgbToHex(bg),
  };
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

  for (const requiredKey of INTENTIONAL_CUSTOM_KEYS) {
    if (!(requiredKey in colors)) {
      fail(`[${relPath}] Chave estrutural obrigatória ausente: "${requiredKey}"`);
    }
  }

  // Valida hexadecimais e contraste APCA em tokenColors
  const editorBg = colors['editor.background'] ? parseHex(colors['editor.background']) : null;

  for (const rule of data.tokenColors || []) {
    const { foreground, background } = rule.settings || {};
    if (foreground && !HEX_REGEX.test(foreground)) {
      fail(`[${relPath}] Hex inválido em tokenColors (${rule.name}): ${foreground}`);
      continue;
    }
    if (background && !HEX_REGEX.test(background)) {
      fail(`[${relPath}] Hex inválido em tokenColors (${rule.name}): ${background}`);
      continue;
    }

    if (foreground && editorBg) {
      const ruleBg = background ? composite(parseHex(background), editorBg) : editorBg;
      const ruleFg = composite(parseHex(foreground), ruleBg);
      const lc = apcaContrast(ruleFg, ruleBg);
      const scopes = Array.isArray(rule.scope) ? rule.scope : rule.scope ? [rule.scope] : [];
      const isSubtle = scopes.some((s) => SUBTLE_SYNTAX_SCOPES.has(s));
      const minLc = isSubtle ? 24 : 40;

      if (lc < minLc) {
        fail(
          `[${relPath}] Contraste APCA insuficiente em tokenColors "${rule.name}" (${foreground} sobre ${rgbToHex(ruleBg)}): |Lc| = ${lc.toFixed(1)} (mínimo ${minLc})`
        );
      }
    }
  }

  // Valida hexadecimais e contraste APCA em semanticTokenColors
  for (const [token, spec] of Object.entries(data.semanticTokenColors || {})) {
    const fgHex = typeof spec === 'string' ? spec : spec?.foreground;
    if (!fgHex) continue;
    if (!HEX_REGEX.test(fgHex)) {
      fail(`[${relPath}] Hex inválido em semanticTokenColors (${token}): ${fgHex}`);
      continue;
    }
    if (editorBg) {
      const fg = composite(parseHex(fgHex), editorBg);
      const lc = apcaContrast(fg, editorBg);
      if (lc < 40) {
        fail(
          `[${relPath}] Contraste APCA insuficiente em semanticTokenColors "${token}" (${fgHex} sobre ${colors['editor.background']}): |Lc| = ${lc.toFixed(1)} (mínimo 40)`
        );
      }
    }
  }

  // Auditoria de contraste APCA na interface (UI)
  let auditedPairs = 0;
  for (const [fgKey, bgKey, baseKey, minFailLc, minWarnLc] of UI_CONTRAST_PAIRS) {
    if (!colors[fgKey] || !colors[bgKey]) continue;
    auditedPairs++;
    const { lc, effectiveFg, effectiveBg } = measurePair(colors, fgKey, bgKey, baseKey);

    if (lc < minFailLc) {
      fail(
        `[${relPath}] Contraste APCA insuficiente: ${fgKey} (${effectiveFg}) sobre ${bgKey} (${effectiveBg}) -> |Lc| = ${lc.toFixed(1)} (mínimo ${minFailLc})`
      );
    } else if (lc < minWarnLc) {
      warn(
        `[${relPath}] Contraste APCA limítrofe: ${fgKey} (${effectiveFg}) sobre ${bgKey} (${effectiveBg}) -> |Lc| = ${lc.toFixed(1)} (recomendado >= ${minWarnLc})`
      );
    }
  }

  return { data, auditedPairs };
}

// 4. Execução principal e paridade entre variantes
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const themeEntries = pkg.contributes?.themes || [];

if (themeEntries.length === 0) {
  fail('[package.json] Nenhum tema registrado em contributes.themes.');
}

const loadedThemes = new Map();
let totalUiPairs = 0;

for (const entry of themeEntries) {
  const result = validateThemeFile(entry.path);
  if (result) {
    loadedThemes.set(entry.path, result.data);
    totalUiPairs = Math.max(totalUiPairs, result.auditedPairs);
  }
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

  if (
    relativeLuminance(parseHex(softTheme.colors['editor.background'])) <=
    relativeLuminance(parseHex(baseTheme.colors['editor.background']))
  ) {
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

// Exibe avisos de calibração (não bloqueiam o build, exceto com --strict)
if (warnings.length > 0) {
  console.warn(`\n⚠️  ${warnings.length} aviso(s) de calibração APCA:\n`);
  for (const item of warnings) console.warn(`  • ${item}`);
  if (STRICT_MODE) {
    fail(`Modo --strict ativo: ${warnings.length} aviso(s) tratados como erro.`);
  }
}

// Resultado final
if (errors.length > 0) {
  console.error(`\n❌ Validação falhou com ${errors.length} erro(s):\n`);
  for (const err of errors) console.error(`  • ${err}`);
  console.error('');
  process.exit(1);
}

console.log(
  `✅ Validação aprovada (${loadedThemes.size} tema(s), ${Object.keys(baseTheme?.colors || {}).length} chaves de UI, ${totalUiPairs} pares APCA + sintaxe auditados).`
);
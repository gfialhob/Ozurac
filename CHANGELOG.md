# 📋 Changelog

## [1.6.0]
### ✨ Adicionados
- **Novos Ícones de Arquivos e Ferramentas (`ozurac-icons/`):**
  - Adicionados **27 novos ícones dedicados**: `ai` (`CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `.cursorrules`, `.cursorignore`, `.windsurfrules`, `copilot-instructions.md`), `biome` (`biome.json`, `biome.jsonc`), `bun` (`bun.lock`, `bun.lockb`, `bunfig.toml`), `ci` (`.gitlab-ci.yml`, `.travis.yml`, `azure-pipelines.yml`, `jenkinsfile`, `dependabot.yml`, `renovate.json`), `compose` (`docker-compose.yml`, `compose.yaml`), `contributing` (`CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `CODEOWNERS`, `AUTHORS`), `deno` (`deno.json`, `deno.lock`), `diff` (`.diff`, `.patch`), `drizzle` (`drizzle.config.*`), `helm` (`Chart.yaml`, `Chart.lock`, `values.yaml`), `hook` (`*.hook.*`, `*.hooks.*`, `*.composable.*`), `http` (`.http`, `.rest`), `i18n` (`i18n.*`, `locale.json`, `.po`, `.pot`), `log` (`.log`, `.logs`, `npm-debug.log`, `yarn-error.log`), `makefile` (`Makefile`, `GNUmakefile`, `.mk`), `middleware` (`*.middleware.*`, `*.guard.*`, `*.interceptor.*`, `*.pipe.*`), `migration` (`*.migration.*`, `*.seed.*`, `*.seeder.*`), `mock` (`*.mock.*`, `*.fixture.*`, `*.stub.*`, `*.fake.*`), `proto` (`.proto`, `buf.yaml`, `openapi.*`, `swagger.*`), `schema` (`*.schema.*`, `*.dto.*`, `*.validator.*`, `*.zod.ts`), `secure` (`SECURITY.md`, `security.txt`, `.snyk`, `auth.config.*`, `*.auth.*`, `*.session.*`, `*.jwt.*`, `*.oauth.*`), `service` (`*.service.*`, `*.repository.*`, `*.provider.*`, `*.usecase.*`), `shader` (`.glsl`, `.hlsl`, `.wgsl`, `.shader`, `.vert`, `.frag`), `sql` (`.sql`, `.pgsql`, `.sqlite`, `.db`), `store` (`*.store.*`, `*.slice.*`, `*.reducer.*`, `*.state.*`), `uv` (`uv.lock`, `uv.toml`, `ruff.toml`) e `vitest` (`vitest.config.*`, `vitest.workspace.ts`).
- **Novas Pastas Temáticas (`ozurac-icons/`):**
  - Adicionados **6 novos pares de pastas temáticas** (estados fechado e aberto): `ai` (`ai`, `.ai`, `prompts`, `agents`, `.claude`, `.cursor`), `middleware` (`middleware`, `middlewares`, `interceptors`, `guards`, `pipes`), `migrations` (`migrations`, `migration`, `seeds`, `seeders`), `mocks` (`mocks`, `__mocks__`, `fixtures`, `stubs`, `fakes`), `schemas` (`schemas`, `schema`, `validators`, `validation`, `dto`) e `store` (`store`, `stores`, `state`, `states`, `redux`, `zustand`), totalizando **49 pares** e **207 nomes de diretórios**.
- **Sugestões Inline Edit, Cobertura de Testes, Revisão Inline e Sticky Scroll (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionada estilização completa para **Inline Edit / Next Edit Suggestions** (`inlineEdit.gutterIndicator.*`, `inlineEdit.original*`, `inlineEdit.modified*` e `inlineEdit.tabWillAcceptModifiedBorder`).
  - Adicionada borda superior para abas ativas em foco e em segundo plano (`tab.activeBorderTop` e `tab.unfocusedActiveBorderTop`), além das bordas estruturais `sideBar.border` e `panel.border` (`#181818`).
  - Adicionada estilização completa para cobertura de testes nativa (`testing.coveredBackground`, `testing.coveredBorder`, `testing.uncoveredBackground`, `testing.uncoveredBorder`, `testing.coverCountBadgeBackground`, `testing.coverCountBadgeForeground` e `testing.peekBorder`).
  - Adicionadas cores dedicadas para comentários de revisão de código inline (`editorCommentsWidget.resolvedBorder`, `editorCommentsWidget.unresolvedBorder`, `editorCommentsWidget.rangeBackground` e `editorCommentsWidget.rangeActiveBackground`).
  - Adicionadas chaves complementares de rolagem fixa (`editorStickyScroll.shadow`, `editorStickyScrollGutter.background` e `sideBarStickyScroll.shadow`), textos auxiliares (`descriptionForeground` e `disabledForeground`) e elementos de páginas/previews Markdown (`textBlockQuote.*`, `textCodeBlock.background`, `textPreformat.border` e `textSeparator.foreground`).
- **Destaque Semântico de Declarações e Mutabilidade (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Expandido `semanticTokenColors` de 17 para **28 regras**, aplicando **negrito** (`bold`) a declarações de funções, métodos, classes, interfaces, structs, enums, tipos, *type parameters*, namespaces e macros (`*.declaration`), além de sublinhado semântico para variáveis mutáveis (`*.mutable`).
  - Adicionadas regras específicas para tags e tipos de JSDoc/Docstrings, pontuação estrutural (`.`, `,`, `;`), links e identificadores de linguagem em blocos de código Markdown.
- **Internacionalização e Documentação Bilíngue (`package.nls*.json`, `README.md` e `README.pt-br.md`):**
  - Adicionada localização do manifesto da extensão (`package.nls.json` em inglês e `package.nls.pt-br.json` em português) e documentação bilíngue completa (`README.md` como padrão em inglês e `README.pt-br.md` em português).

### 🔄 Alterações
- Expansão da cobertura de interface de 607 para **669 chaves** auditadas nas variantes `Ozurac` e `Ozurac-Soft`.
- Expansão do pacote **Ozurac Icons** de 177 para **216 ícones dedicados**, cobrindo **207 nomes de pastas** (fechadas e abertas), **1.149 extensões e nomes de arquivo** (682 extensões e 467 nomes exatos) e **73 IDs de linguagem**.
- Padronização visual dos badges (`for-the-badge`), refinamento das *keywords* no `package.json` e atualização das métricas de cobertura no `README.md` e `README.pt-br.md`.

### 🚀 Melhorias e Correções
- **Ícones (`ozurac-icons/`):**
  - Ícones redesenhados: `folder-secure`, `folder-secure-open`, `folder-controller`, `folder-open-controller`, `controller`, `monorepo` e `tsconfig`.
- **Listas, Sticky Scroll e Realce de Sintaxe (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Ajustados `list.focusBackground` (`#00995D40`) e `list.focusOutline` (`#00995D26`), substituindo o fundo cinza neutro na barra lateral por um destaque verde harmônico com alto contraste de leitura.
  - Ajustados `editorStickyScroll.background` (`#141414`) e `editorStickyScrollHover.background` (`#00995d26`) para melhorar a separação visual do cabeçalho fixo do editor.
  - Corrigido o escopo de chaves YAML (`entity.name.tag.yaml`) para utilizar o mesmo ciano (`#56b6c2`) de propriedades de objetos e dicionários, consolidando a regra no `tokenColors` e evitando que arquivos `.yml` fiquem inteiros em verde.
- **Auditoria Perceptual APCA e Calibração de Contraste (`scripts/validate.js`, `Ozurac.json` e `Ozurac-Soft.json`):**
  - Substituído o cálculo WCAG 2.1 no `scripts/validate.js` pelo algoritmo perceptual **APCA-W3 (`|Lc|`)** com composição de canal alfa e modo `--strict`, auditando **56 pares de interface** e todas as regras de `tokenColors` e `semanticTokenColors` nas variantes `Ozurac` e `Ozurac Soft`.
  - Calibrados `sideBar.foreground` (`#888888`), `menu.selectionForeground` (`#00a866`), `statusBarItem.remoteForeground` (`#00a866`) e `editorInlayHint.foreground` (`#737373`) para manter leitura uniforme em ambas as variantes sem alertas de contraste.

## [1.5.5]
### ✨ Adicionados
- **Interface Moderna e Superfícies Flutuantes (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionado suporte completo ao layout moderno de cartões flutuantes e moldura externa (`modernUI.shellBackground`, `modernUI.inactiveShellBackground`, `surface.background`, `surface.foreground`, `surface.border`, `modernPanel.border` e `modernSash.gripForeground`).
  - Adicionada estilização dedicada para abas modernas de painéis e editores (`modernTab.*` e `modernEditorTab.*`), incluindo fundos opacos para ações de guia (`activeActionBackground`, `hoverActionBackground`, `activeHoverActionBackground` e `selectedActionBackground`).
  - Adicionada estilização para a barra de atividades moderna (`modernActivityBar.background`, `modernActivityBar.inactiveBackground`, `modernActivityBar.border` e `modernActivityBarItem.*`).
- **Estados de Abas Desfocadas (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionadas as 6 chaves para grupos de editores em segundo plano (`tab.unfocusedHoverBackground`, `tab.unfocusedHoverForeground`, `tab.unfocusedActiveBackground`, `tab.unfocusedInactiveBackground`, `tab.unfocusedActiveForeground` e `tab.unfocusedInactiveForeground`).
- **Console de Depuração (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionado suporte completo ao Console de Depuração (`debugConsole.infoForeground`, `debugConsole.warningForeground`, `debugConsole.errorForeground`, `debugConsole.sourceForeground` e `debugConsoleInputIcon.foreground`).
- **Aba Bem-vindo e Guias Interativos (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionada estilização completa da página inicial e guias interativos (`welcomePage.background`, `welcomePage.tileBackground`, `welcomePage.tileHoverBackground`, `welcomePage.tileBorder`, `welcomePage.progress.*` e `walkthrough.stepTitle.foreground`).
- **Gráficos Nativos, Perfis, Git e Menus (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionada paleta dedicada para gráficos nativos, notebooks e cobertura de testes (`charts.foreground`, `charts.lines`, `charts.red`, `charts.blue`, `charts.yellow`, `charts.orange`, `charts.green` e `charts.purple`).
  - Adicionados emblemas e divisor de perfis (`profileBadge.background`, `profileBadge.foreground` e `profiles.sashBorder`), cor dedicada para arquivos renomeados no Git (`gitDecoration.renamedResourceForeground`) e fundo explícito para listas suspensas (`dropdown.listBackground`).

### 🔄 Alterações
- Expansão da cobertura de interface de 549 para **607 chaves** auditadas nas variantes Ozurac e Ozurac-Soft.
- Atualização das capturas de prévia (*preview*) no `README.md` e no VS Code Marketplace para refletir a versão 1.5.5.

### 🚀 Melhorias e Correções
- **Hierarquia de Superfícies, Central de Comandos e Bordas (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Elevados `panel.background`, `terminal.background`, `input.background` e `editorSuggestWidget.background` para `#101010`, alinhando o plano base dos painéis inferiores, campos de entrada e autocompletar ao editor, e ajustado `editorWidget.background` para `#0C0C0C`.
  - Refinado o destaque da Central de Comandos (`commandCenter.background` em `#101010`, `commandCenter.activeBackground` em `#161616` e `commandCenter.activeBorder` em `#00995d66`) e das pílulas de atalhos (`keybindingLabel.background` em `#101010` e `keybindingLabel.bottomBorder` em `#00995D`).
  - Uniformizadas as bordas estruturais e divisórias internas em `#181818` (`commandCenter.inactiveBorder`, `activityBar.activeBorder`, `separator.border`, `sideBarStickyScroll.border`, `window.activeBorder`, `sideBarActivityBarTop.border`, `editorGroup.dropIntoPromptBackground`, `editorStickyScroll.border`, `diffEditor.border`, `terminalStickyScroll.border`, `notebook.cellBorderColor` e `notebook.outputContainerBorderColor`), suavizada `input.border` (`#00995d26`) e alinhado `titleBar.inactiveBackground` em `#050505`.
  - Refinados o widget de sugestões (`editorSuggestWidget.border` em `#00995D26` e `editorSuggestWidget.selectedBackground` em `#00995d26`), o destaque de *hover* em abas (`tab.hoverBackground` em `#0f291f`), a seleção em listas rápidas (`quickInputList.focusBackground` e `quickInputList.focusForeground`), a guia de indentação ativa (`editorIndentGuide.activeBackground1` em `#005a37`) e a borda de correspondência de colchetes (`editorBracketMatch.border` em `#00995D26`), além de definida opacidade sólida em `walkThrough.embeddedEditorBackground` (`#0a0a0a`) e ajustada a legibilidade em `activityBar.foreground`, `sideBar.foreground`, `tab.inactiveForeground` e `list.inactiveSelectionForeground`.


## [1.5.4]
### ✨ Adicionados
- **Identidade Visual:**
  - Ícone oficial do tema Ozurac redesenhado.
- **Destaque Semântico Completo (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Expandido `semanticTokenColors` de 3 para 17 regras (`interface`, `typeParameter`, `namespace`, `struct`, `variable.readonly`, `property.readonly`, `parameter`, `macro`, `decorator`, `event`, `function.defaultLibrary`, `method.defaultLibrary`, `label` e `*.deprecated`), sincronizando o texto do editor com os ícones do *IntelliSense*.
- **Grafo Git, Multi-File Diff e Jupyter Notebooks (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionada estilização completa para o grafo de histórico do Controle de Versão (`scmGraph.foreground1`–`5`, `scmGraph.historyItemRefColor`, `scmGraph.historyItemRemoteRefColor`, `scmGraph.historyItemBaseRefColor` e estados de *hover*).
  - Adicionado suporte dedicado ao editor de comparação de múltiplos arquivos (`multiDiffEditor.headerBackground`, `multiDiffEditor.background` e `multiDiffEditor.border`).
  - Adicionada configuração completa para Jupyter Notebooks (`notebook.*`, `notebookScrollbarSlider.*`, `notebookStatus*Icon.foreground` e `notebookEditorOverviewRuler.runningCellForeground`).
- **Ícones de Símbolos no Editor e Terminal (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionadas todas as 33 chaves de `symbolIcon.*` (`array`, `boolean`, `class`, `color`, `constant`, `constructor`, `enumerator`, `enumeratorMember`, `event`, `field`, `file`, `folder`, `function`, `interface`, `key`, `keyword`, `method`, `module`, `namespace`, `null`, `number`, `object`, `operator`, `package`, `property`, `reference`, `snippet`, `string`, `struct`, `text`, `typeParameter`, `unit` e `variable`).
  - Adicionadas todas as 18 chaves de `terminalSymbolIcon.*` (`alias`, `argument`, `branch`, `commit`, `file`, `flag`, `folder`, `inlineSuggestion`, `method`, `option`, `optionValue`, `pullRequest`, `pullRequestDone`, `remote`, `stash`, `symbolicLinkFile`, `symbolicLinkFolder` e `tag`) para o autocompletar e integração de *shell* do terminal.
- **Recursos Avançados do Terminal Integrado (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionados estados de seleção inativa, busca, *hover*, arraste, borda de aba ativa e dica inicial (`terminal.inactiveSelectionBackground`, `terminal.findMatch*`, `terminal.findMatchHighlight*`, `terminal.hoverHighlightBackground`, `terminal.dropBackground`, `terminal.tab.activeBorder` e `terminal.initialHintForeground`).
  - Adicionadas decorações e guia de execução de comandos (`terminalCommandDecoration.*` e `terminalCommandGuide.foreground`), marcadores da régua lateral (`terminalOverviewRuler.*`) e rolagem fixa (`terminalStickyScroll.*` e `terminalStickyScrollHover.background`).
- **Estados Avançados do Editor (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionadas chaves para destaques de ocorrências (`editor.wordHighlightBorder`, `editor.wordHighlightStrongBorder`, `editor.wordHighlightTextBackground/Border`), salto para definição (`editor.symbolHighlightBackground/Border`), edição vinculada de tags (`editor.linkedEditingBackground`), navegação de *snippets* (`editor.snippetTabstopHighlight*`, `editor.snippetFinalTabstopHighlight*`), depuração *inline* (`editor.inlineValuesBackground/Foreground`, `editor.stackFrameHighlightBackground`, `editor.focusedStackFrameHighlightBackground`), indicadores auxiliares (`editor.placeholder.foreground`, `editor.compositionBorder`, `editor.foldPlaceholderForeground`), destaque de texto encontrado (`editor.findMatchHighlightForeground`) e numeração de linha final (`editorLineNumber.dimmedForeground`).
- **Ícones de Depuração e Testes (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionada configuração completa para `debugIcon.*` (breakpoints ativos, desabilitados, não verificados, *stackframes* e controles de execução/passo) e `testing.icon*` (aprovado, falho, erro, na fila e ignorado).
- **Banners, Atalhos de Teclado, Alertas Markdown e Interação (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionada estilização para divisórias redimensionáveis (`sash.hoverBorder`), pílulas de atalhos de teclado (`keybindingLabel.*`), alertas no preview Markdown (`markdownAlert.note/tip/important/warning/caution.*`) e faixas globais/Modo Restrito (`banner.background`, `banner.foreground`, `banner.iconForeground`).
- **Barra de Status, Configurações, Inputs e Navegação (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionados estados completos da barra de status (`statusBar.focusBorder`, `statusBarItem.focusBorder`, `compactHoverBackground`, `prominent*`, `error*`, `warning*` e `offline*`).
  - Expandida a estilização de `settings.*` (`modifiedItemIndicator`, `sashBorder`, `rowHoverBackground`, `focusedRowBorder`, `dropdown*`, `dropdownListBorder`, `checkbox*`, `textInput*` e `numberInput*`).
  - Adicionados balões de validação de entrada (`inputValidation.*`), *hover* de opções (`inputOption.hoverBackground`), ícones do painel *Problemas* (`problems*Icon.foreground`), controles do minimapa (`minimapSlider.*`), seletor de *breadcrumbs* (`breadcrumbPicker.background`), bordas complementares (`surface.border`, `separator.border`, `sideBarStickyScroll.border`, `window.activeBorder/inactiveBorder`, `extensionButton.border`) e estados de grupos/abas (`editorGroup.drop*`, `editorGroupHeader.noTabsBackground`, `sideBarTitle.background`, `sideBarActivityBarTop.border`).

### 🚀 Melhorias e Correções
- **Organização Estrutural e Bordas do Workbench (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Reordenadas todas as chaves de `colors` por grupos funcionais da interface e removidas as chaves inválidas (`editor.border` e `editor.selectionForeground`).
  - Definido `"surface.border": "#181818"` para suavizar as divisórias estruturais do *grid* e removidas as propriedades redundantes de borda sobrescritas (`titleBar.border`, `activityBar.border`, `sideBar.border`, `editorGroupHeader.tabsBorder`, `panel.border` e `panelSection.border`).
- **Unificação da Paleta de Diagnóstico, Terminal e Sintaxe (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Suavizado o texto padrão do terminal para `#d4d4d4`, alinhada a seleção ativa para `#00995d80`, elevado o contraste de `terminal.ansiBrightBlack` (`#797979`) e harmonizado `terminal.ansiBrightGreen` (`#1ED78E`).
  - Padronizados os indicadores de erro (`#ff7b86`), aviso (`#e5c07b`) e informação (`#61afef`) no editor (`editorError/Warning/Info`), calha (`editorGutter.*`), régua de marcadores (`editorMarkerNavigation*`), minimapa (`minimap.*Highlight`), notificações e colchetes inesperados.
  - Alinhados os escopos de `tokenColors` (código inválido, *diffs*, expressões regulares e tokens de *log*) à mesma tríade diagnóstica e suavizado o branco puro para `#d4d4d4` em blocos embutidos, expressões de *template string* e *imports* Java.
- **Superfícies de Interação, Menus, Barra Lateral, Editor e Painéis (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Padronizados os estados de *hover*/seleção em `#00995d26` para `menubar.selectionBackground` e `menu.selectionBackground`, escurecido `menu.background` (`#0a0a0a`), adicionada borda de seleção (`menu.selectionBorder` em `#00995D40`) e ajustadas as bordas de `commandCenter.*` e `pickerGroup.border`.
  - Harmonizados `editor.selectionHighlightBackground` e `editor.findMatchHighlightBackground` (`#00995D26`), suavizado `editor.foldBackground` (`#00995d1f`), ajustado `checkbox.background` para `#00995D15` (melhor integração na variante *Ozurac Soft*), escurecidos `editorWidget.background` (`#000705`), `input.background` e `dropdown.background` (`#0A0A0A`) e uniformizados `button.secondary*`.
  - Atualizada a progressão de `scrollbarSlider.*` (`#ffffff1a` / `#00995d55` / `#00995d88`), ajustados `statusBar.debuggingBackground` (`#20160a`), `settings.focusedRowBackground` (`#00995d40`) e substituídos os destaques laranja/azul do `peekView` e `merge.incoming*` por tons harmônicos da paleta Ozurac.
  

## [1.5.3]
### ✨ Adicionados
- **Suporte a Chat e Inline Chat (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionada estilização completa para o painel de Chat e o widget flutuante de Inline Chat (`chat.*`, `inlineChat.*`, `inlineChatInput.*` e `inlineChatDiff.*`), integrando balões de requisição, comandos `/` (`slashCommand`), avatares, contadores de linhas adicionadas/removidas e destaques de *diff* à paleta escura e esmeralda do tema.
- **Botões de Extensões e Barras de Ferramentas (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionadas chaves para ações da página de extensões (`extensionButton.background`, `extensionButton.foreground`, `extensionButton.hoverBackground`, `extensionButton.prominentForeground`, `extensionButton.prominentHoverBackground`, `extensionButton.separator`) e estados de interação para barras de ferramentas (`toolbar.hoverBackground`, `toolbar.activeBackground`).

### 🚀 Melhorias e Correções
- **Bordas, Popups e Divisórias Estruturais (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionado contorno esmeralda translúcido (`#00995d40`) em modais e widgets flutuantes (`widget.border`, `editorWidget.*`, `editorSuggestWidget.border`, `editorHoverWidget.border`, `menu.border`, `notifications*.border`), campos de entrada (`input.border`, `dropdown.border`, `checkbox.border`), ferramentas de depuração (`debugToolBar.border`, `debugExceptionWidget.border`), cabeçalho de configurações (`settings.headerBorder`), abas (`tab.border`) e divisórias estruturais (`sideBar.border`, `sideBarSectionHeader.border`, `editorGroup.border`, `panel.border`, e `panelSection.border` em `#00995D4D`).
  - Escurecida a borda inferior da barra de abas (`editorGroupHeader.tabsBorder` em `#080808`) e ajustado o separador de menus (`menu.separatorBackground` em `#003b2440`).
- **Activity Bar, Abas e Listas (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Uniformizados `activityBar.background` e `activityBar.activeBackground` em `#111111` e ajustado `editorGroupHeader.tabsBackground` para `#0A0A0A`.
  - Elevado o contraste da seleção ativa em listas (`list.activeSelectionForeground` em `#1ED78E` sobre `#00995d1f`), ajustado `list.inactiveSelectionForeground` para `#00995D` e suavizado `list.hoverBackground` para `#00995d1f`.
- **Links, Botões e Texto Pré-formatado (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Elevado o contraste de `textLink.foreground` (`#00995D`) e `textLink.activeForeground` (`#1ED78E`), suavizado o brilho de `textPreformat.foreground` (`#1ea570`), adicionada borda sutil em botões (`button.border` e `button.secondaryBorder` em `#00995c1c`) e adaptados os botões secundários (`button.secondary*`) à paleta verde-escura do tema.
- **Barra de Status (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Uniformizado o fundo sem pasta aberta (`statusBar.noFolderBackground` em `#050505`), escurecidas suas bordas (`#080808`) e adicionados estados de *hover* (`statusBarItem.hoverForeground`, `statusBarItem.remoteHover*`).
- **Terminal Integrado, Minimapa e Git (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Corrigido o contraste de `terminal.ansiBlack` (`#1e1e1e`), ajustada a luminância entre `terminal.ansiWhite` (`#d4d4d4`) e `terminal.ansiBrightWhite` (`#ffffff`) e alinhada a seleção (`terminal.selectionBackground` em `#1f473699`) ao editor.
  - Adicionado canal alfa em `minimap.findMatchHighlight` (`#00995d80`) e `minimap.selectionHighlight` (`#00995d4d`), atualizados os marcadores da calha (`minimapGutter.*`) e substituídas as cores padrão de `gitDecoration.*` pela paleta do Ozurac.
  

## [1.5.2]
### ✨ Adicionados
- **Estilização de Código Inline (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Adicionadas as chaves `textPreformat.foreground` (`#1ED78E`) e `textPreformat.background` (`#00995D26`), alinhando os blocos de código inline da página da extensão na Marketplace e de visualizações Markdown à paleta esmeralda do tema.

### 🔄 Alteração
- **Ícones (`ozurac-icons/`):**
  - Ícones redesenhados: `audio` e `video`.

### 🚀 Melhorias e Correções
- **Seleção, Busca e Destaques no Editor (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Melhorado o contraste da seleção de texto (`editor.selectionBackground` em `#1f4736` e `editor.inactiveSelectionBackground` translúcido em `#1f473680`).
  - Calibrados os destaques de ocorrências e *hover* (`selectionHighlightBackground`, `wordHighlightBackground`, `wordHighlightStrongBackground` e `hoverHighlightBackground`) na paleta verde do tema, removendo resquícios do azul padrão do VS Code.
  - Suavizado o destaque do Localizador (`editor.findMatchBackground` em `#00995d33` e `editor.findMatchBorder` em `#00995d`) e definida `scrollbar.shadow` como transparente (`#00000000`), eliminando a faixa horizontal verde ao rolar arquivos.
  - Adicionado canal alfa nas cores de fundo de conflitos de *merge* (`merge.*`) para evitar que sobreponham o código subjacente.
  - Removida a propriedade inválida `commandCenter.inactiveBackground`.
- **Documentação e Repositório:**
  - Atualizadas as capturas de tela com títulos no `README.md` (`preview-ozurac.png` e `preview-ozuracsoft.png`).


## [1.5.1]
### 🔄 Alterações
- **Ícones (`ozurac-icons/`):**
  - Ícones redesenhados: `folder-api`, `folder-api-open`, `folder-assets`, `folder-assets-open` e `image`.

### 🚀 Melhorias e Correções
- **Hierarquia de Superfícies e Bordas (`Ozurac.json` e `Ozurac-Soft.json`):**
  - Ajustada a profundidade visual entre os painéis: Barra de Título e Status em `#050505`, Explorador e Terminal em `#0a0a0a`, Activity Bar e menus em `#0c0c0c` e Editor em `#101010`.
  - Suavizadas as bordas divisórias da interface (`#0b0b0b` a `#181818`), corrigida a sintaxe de `titleBar.border` e removida a linha vertical da *Overview Ruler*.
  - Calibrado o destaque da linha ativa (`#161616`) e a seleção inativa do Explorador (`#141414`) para o novo fundo do editor.
  - Estilizados o *Command Center*, o *Find Widget* e os menus da barra superior na paleta escura do tema.
  - Ajustados os ícones ativos da Activity Bar (`#006b40` com borda `#00995d`), os links da UI e do editor (`#006B40` / `#00995D` / `#00D883`) e o cursor do terminal (`#00D481`).
  - Atualizadas as guias de indentação (`editorIndentGuide.background1` / `activeBackground1`), destaques de colchetes, resultados de busca e cores translúcidas do *Diff Editor*.
  
  
## [1.5.0]
### ✨ Adicionados
- **Variante de Tema (`Ozurac Soft`):**
  - Adicionado o tema **Ozurac Soft** (`themes/Ozurac-Soft.json`), substituindo o preto absoluto por superfícies em grafite-esverdeado profundo para reduzir fadiga visual e *halation* em ambientes iluminados, mantendo 100% da paleta de sintaxe do tema principal.
- **Novas Pastas Temáticas (`ozurac-icons/`):**
  - Adicionados **3 novos pares de pastas temáticas** (estados fechado e aberto): `ci` (`workflows`, `.workflows`, `.ci`, `pipelines`, `.pipelines`, `.circleci`, `.buildkite`, `actions`), `cypress` (`.cypress`) e `storybook` (`.storybook`, `stories`), totalizando **43 pares** e **mais de 170 nomes de diretórios**.
- **Novos Ícones de Frameworks e Ferramentas:**
  - Adicionados **7 novos ícones**: `astro`, `cypress`, `monorepo` (`turbo.json`, `nx.json`, `lerna.json`, `pnpm-workspace.yaml`), `playwright`, `storybook`, `svelte` e `terraform` (`.tf`, `.tfvars`, `.hcl`).
- **Automação e Auditoria (`scripts/` e CI):**
  - Adicionados os scripts `scripts/validate-icons.js` (`npm run validate`) e `scripts/build-soft-theme.js` (`npm run build:soft`), integrados ao GitHub Actions para validar integridade referencial de SVGs, detectar arquivos órfãos, conferir simetria entre pastas abertas/fechadas e verificar sincronia de versão.

### 🔄 Alterações
- **Ícones (`ozurac-icons/`):**
  - Ícones redesenhados: `dll`, `file`, `font`, `pdf`, `template`, `txt`, `xml`, `yaml` e `zip`.

### 📝 Documentação e Marketplace
- Atualizada a contagem total para **177 ícones dedicados** no `README.md` e adicionada a keyword `Soft Dark` no `package.json`.


## [1.4.0]
### ✨ Adicionados
- **Pastas Temáticas (`ozurac-icons/`):**
  - Adicionados **40 pares de pastas temáticas** (estados fechado e aberto), cobrindo **mais de 160 nomes de diretórios**: `src`, `components`, `assets`, `test`, `docs`, `config`, `.github`, `api`, `utils`, `types`, `hooks`, `pages`, `theme`, `i18n`, `database`, `secure`, `scripts`, `infra`, `packages`, `svg`, `.vscode`, `.git`, `controller`, `upload`, `update`, `routes`, `windows`, `linux`, `font`, `app`, `video`, `audio`, `admin`, `dist`, `public`, `services`, `android`, `ios`, `docker` e `logs`.
- **Novos Ícones de Linguagens e Ferramentas:**
  - Adicionados **15 novos ícones**: `c`, `controller`, `cpp`, `csharp`, `dart`, `database`, `eslint`, `jest`, `kotlin`, `lua`, `nextjs`, `prisma`, `rust`, `tsconfig` e `vite`.

### 🔄 Alterações
- **Ícones Base de Pasta (`folder`, `folder-open`, `folder-root`, `folder-root-open`):**
  - Geometria e preenchimento unificados com o novo padrão visual das pastas temáticas.
- **Documentação e Marketplace:**
  - Atualizada a contagem total para **164 ícones dedicados** no `README.md` e adicionada a keyword `Folder Icons` no `package.json`.


## [1.3.2]
### 🚀 Melhorias e Correções
- **Tema de Cores (`Ozurac.json`):**
  - Corrigida a cor quase invisível (`#000080`) do escopo `header` e removido o sublinhado excessivo em `entity.name.type`.
  - Unificada a cor de `enumMember` (`#56b6c2`) entre destaque semântico e TextMate, evitando troca de cor ao carregar o Language Server.
  - Removidas regras duplicadas de comentários e `keyword.control`, além de harmonizar tags/atributos HTML com a paleta do tema.
  - Melhorado o contraste de fundo do *Peek View* (`#0e1714`) e ajustada a cor de conflitos do Git (`#ff7b86`).
  - Adicionado suporte a recursos modernos do VS Code: *Sticky Scroll*, *Inlay Hints*, *Ghost Text* (Copilot/inline completions), *Quick Input* (`Ctrl+P`) e guias ativas de pares de colchetes.
- **Tema de Ícones (`ozurac-icons.json`):**
  - Corrigidos os mapeamentos de `.dockerignore` e `.containerignore`, removidas entradas inválidas com barra (`.config/...`) em `fileNames`, corrigidos `javascriptreact`/`typescriptreact` para o ícone `react` e padronizado `package-lock.json` para o ícone `lock`.
- **Documentação e Marketplace:**
  - Expandidas as `keywords` no `package.json`, atualizada a contagem de ícones no `README.md` e padronizada a formatação do `CHANGELOG.md`.

## [1.3.1]
### 🔄 Alterações
- Ícones redesenhados: `certificate`, `license`.
- Cores de sintaxe revisadas (variáveis, propriedades, keywords, números, classes, constantes, funções, métodos, strings, operadores, funções especiais e comentários), seguindo a identidade verde do tema e reaproveitando os acentos já usados nos pares de colchetes (amarelo, ciano, laranja).
- Paleta ANSI do terminal atualizada (vermelho, amarelo, azul, ciano, magenta), harmonizando com o restante do tema.
- Cada regra de `tokenColors` agora tem um campo `name` descritivo, facilitando a manutenção do arquivo.


## [1.3.0]
### ✨ Adicionados
- Novos ícones: 3D, Android, Chrome, Disc, Django, Docker, Draw.io, EditorConfig, .env, EPUB, EXE, Figma, Font, Go, GraphQL, PHP, Prettier, TOML, Vue, WebAssembly e Template.
- Ícones de pasta raiz (`folder-root` e `folder-root-open`), restaurando a distinção visual da pasta raiz do workspace.

### 🔄 Alterações
- Ícones redesenhados: `dll`, `folder-open`, `folder`, `illustrator`, `json`, `key`, `license`, `nodejs`, `photoshop`, `powerpoint`, `python`, `react`, `svg`, `tailwindcss`, `txt`, `typescript`, `xml`, `yaml`.


## [1.2.0]
### ✨ Adicionados
- Novos ícones de extensão: Angular, Áudio, Console (scripts de shell/terminal), DLL, E-mail, Illustrator, npm, Photoshop, React, URL, Vídeo e ZIP (+ formatos de compactação relacionados).

### 🔄 Alterações
- Ícones redesenhados: `certificate`, `changelog`, `excel`, `file`, `image`, `key`, `lock`, `markdown`, `pdf`, `powerpoint`, `powershell`, `readme`, `settings`, `txt`, `word`, `xml`, `yaml`.


## [1.1.1]
### 🔄 Alteração
- Novo ícone da extensão (prompt de terminal `$_` em verde), substituindo o anterior.


## [1.1.0]
### ✨ Adicionado
- File Icon Theme "Ozurac Icons" (`ozurac-icons/`), com +30 ícones cobrindo pastas, arquivo genérico e dezenas de extensões/nomes de arquivo (JS/TS, JSON, HTML, CSS, Markdown, Python, PowerShell, YAML, XML, SVG, imagens, PDF, Word, licença, lock-files, chaves/certificados, configs, Node.js, Java, Tailwind CSS, README, CHANGELOG, entre outros).
- Cores ANSI do terminal alinhadas à paleta do tema (antes usavam o padrão default do VS Code).

## [1.0.4]
### 🚀 Melhorias
- Corrigida cor órfã (marrom) do `listFilterWidget.background`, que destoava da paleta preto+verde.
- Adicionadas cores de bracket pair colorization alinhadas ao tema (antes usava azul/laranja/roxo padrão do VS Code).
- Status bar em modo debug agora tem cor distinta, restaurando o aviso visual de "depuração ativa".
- `terminal.background` definido explicitamente.

### 🔄 Alteração
- Versão mínima do VS Code reduzida de `^1.103.0` para `^1.75.0`, ampliando a compatibilidade.


## [1.0.3]
### 🚀 Melhorias
- Ajustado e refinado o uso da cor verde para melhor destaque visual e consistência na interface.


## [1.0.2]
### 🔄 Alterações
- Adaptação da paleta de cores.
- Melhoria no contraste e destaque visual dos elementos principais.


## [1.0.1]
### ✨ Adicionados
- Inclusão da licença MIT.
- Criação do repositório oficial do projeto.
- Adição de badges informativos no README.
### 🔄 Alteração
- Atualização da paleta de cores.


## [1.0.0]
### 🎉 Lançamento
- Versão inicial
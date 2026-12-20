(function() {
  function mermaidThemeVariables(isDarkMode) {
    const styles = getComputedStyle(root);
    const color = name => styles.getPropertyValue(name).trim();
    const background = color('--entry');
    const text = color('--content');
    const accent = color('--accent');
    const accentBackground = color('--accent-bg');
    const neutral = color('--code-bg');
    const line = color('--secondary');

    const variables = {
      darkMode: isDarkMode,
      background,
      fontFamily: getComputedStyle(document.body).fontFamily,
      fontSize: '14px',
      primaryColor: accentBackground,
      primaryBorderColor: accent,
      primaryTextColor: text,
      secondaryColor: neutral,
      secondaryBorderColor: line,
      secondaryTextColor: text,
      tertiaryColor: neutral,
      tertiaryBorderColor: line,
      tertiaryTextColor: text,
      lineColor: line,
      textColor: text,
      clusterBkg: neutral,
      clusterBorder: line,
      edgeLabelBackground: background,
      nodeBorder: accent,
      titleColor: text,
      git0: accentBackground,
      gitBranchLabel0: text
    };

    // Mind maps use their own indexed palette for the root and branches.
    for (let index = 0; index < 12; index++) {
      variables['cScale' + index] = neutral;
      variables['cScaleLabel' + index] = text;
      variables['cScaleInv' + index] = line;
    }
    return variables;
  }

  async function renderMermaidDiagrams(themeVariables) {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      themeVariables,
      themeCSS: `
        .mindmap-edges .edge { stroke: var(--secondary); stroke-width: 2px; }
        .mindmap-node .node-bkg { stroke: var(--border); }
        .mindmap-node line[class^="node-line-"] { display: none; }
        .section-root .node-bkg { stroke: var(--accent); }
      `
    });

    for (const { pre, source, diagram } of diagrams) {
      const id = 'mermaid-diagram-' + nextDiagramId++;
      try {
        const result = await mermaid.render(id, source);
        diagram.innerHTML = result.svg;
        const svg = diagram.firstElementChild;
        // Keep labels at their rendered size and let wide diagrams scroll.
        svg.setAttribute('width', svg.viewBox.baseVal.width);
        svg.style.removeProperty('max-width');
        if (pre.isConnected) {
          scrollObserver.unobserve(pre);
          scrollObserver.unobserve(pre.firstElementChild);
          pre.replaceWith(diagram);
          scrollObserver.observe(diagram);
        }
        syncKeyboardScroll(diagram);
        result.bindFunctions?.(diagram);
      } catch (error) {
        // Keep the source available if Mermaid cannot render it.
        document.getElementById('d' + id)?.remove();
        console.error('Erro ao renderizar diagrama Mermaid.', error);
      }
    }
  }

  function syncFavicons(theme) {
    document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach(function(icon) {
      var url = new URL(icon.href);
      url.pathname = url.pathname.replace(/(favicon|apple-touch-icon)-(light|dark)(?=[.-])/, '$1-' + theme);
      if (url.href !== icon.href) {
        icon.href = url.href;
      }
    });
  }

  const root = document.documentElement;
  const diagrams = window.mermaid ? Array.from(
    document.querySelectorAll('pre > code.language-mermaid'),
    code => {
      const diagram = document.createElement('div');
      diagram.className = 'mermaid';
      diagram.setAttribute('role', 'group');
      diagram.setAttribute('aria-label', 'Diagrama Mermaid');
      return { pre: code.parentElement, source: code.textContent, diagram };
    }
  ) : [];
  let nextDiagramId = 0;
  let renderQueue = Promise.resolve();

  function syncTheme() {
    const theme = root.dataset.theme === 'dark' ? 'dark' : 'light';
    document.getElementById('theme-toggle')?.setAttribute('aria-pressed', String(theme === 'dark'));
    syncFavicons(theme);
    if (diagrams.length) {
      const themeVariables = mermaidThemeVariables(theme === 'dark');
      renderQueue = renderQueue.then(() => renderMermaidDiagrams(themeVariables)).catch(error => {
        console.error('Erro ao inicializar Mermaid.', error);
      });
    }
  }

  for (const [selector, minWidth] of [['.archive-topics', 960], ['.post-single > details.toc', 1050]]) {
    const details = document.querySelector(selector);
    if (!details) continue;
    const desktop = window.matchMedia(`(min-width: ${minWidth}px)`);
    const syncDetails = ({ matches }) => { details.open = matches; };
    syncDetails(desktop);
    desktop.addEventListener('change', syncDetails);
  }

  if (typeof renderMathInElement === 'function') {
    document.querySelectorAll('.post-content').forEach(function(content) {
      renderMathInElement(content, {
        delimiters: [
          {left: '$$', right: '$$', display: true},
          {left: '$', right: '$', display: false}
        ],
        throwOnError: false
      });
    });
  }

  // Only add tab stops where an article actually needs sideways scrolling.
  function syncKeyboardScroll(target) {
    const overflow = getComputedStyle(target).overflowX;
    const scrollable = (overflow === 'auto' || overflow === 'scroll') && target.scrollWidth > target.clientWidth;
    if (scrollable && !target.hasAttribute('tabindex')) {
      target.tabIndex = 0;
      target.dataset.keyboardScroll = '';
    } else if (!scrollable && target.hasAttribute('data-keyboard-scroll')) {
      target.removeAttribute('tabindex');
      delete target.dataset.keyboardScroll;
    }
  }

  const scrollObserver = new ResizeObserver(entries => {
    for (const { target } of entries) {
      syncKeyboardScroll(target);
    }
  });
  document.querySelectorAll('.post-content :is(pre, pre > code, table, .katex-display)').forEach(
    region => scrollObserver.observe(region)
  );

  syncTheme();
  new MutationObserver(syncTheme).observe(root, {
    attributes: true,
    attributeFilter: ['data-theme']
  });
})();

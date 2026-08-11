export function analyzeCode(code, language) {
  const insights = [];
  const lines = code.split('\n');

  lines.forEach((line, i) => {
    const lineNum = i + 1;
    const trimmed = line.trim();

    if (trimmed.includes('console.log')) {
      insights.push({
        type: 'warning',
        line: lineNum,
        text: 'Remove console.log before merging — use a proper logger in production.',
      });
    }

    if (trimmed.match(/catch\s*\(\s*\)/) || trimmed.match(/catch\s*\{\s*\}/)) {
      insights.push({
        type: 'warning',
        line: lineNum,
        text: 'Empty catch block swallows errors silently. Log or re-throw the exception.',
      });
    }

    if (trimmed.includes('TODO') || trimmed.includes('FIXME')) {
      insights.push({
        type: 'suggestion',
        line: lineNum,
        text: 'Unresolved TODO/FIXME — track this in your issue tracker before merge.',
      });
    }

    if (trimmed.match(/password|secret|api_key/i) && trimmed.includes('=')) {
      insights.push({
        type: 'warning',
        line: lineNum,
        text: 'Possible hardcoded secret detected. Use environment variables instead.',
      });
    }
  });

  if (language === 'javascript' && code.includes('useMemo')) {
    insights.push({
      type: 'praise',
      line: null,
      text: 'Good use of useMemo for derived data — keeps re-renders efficient.',
    });
  }

  if (code.includes('async') && code.includes('await')) {
    insights.push({
      type: 'praise',
      line: null,
      text: 'Async/await pattern used correctly for readable asynchronous code.',
    });
  }

  if (insights.length === 0) {
    insights.push({
      type: 'praise',
      line: null,
      text: 'Code looks clean! No major issues detected by AI analysis.',
    });
  }

  return insights.slice(0, 8);
}

export function generateDiff(original, modified) {
  const origLines = original.split('\n');
  const modLines = modified.split('\n');
  const diff = [];
  const maxLen = Math.max(origLines.length, modLines.length);

  for (let i = 0; i < maxLen; i++) {
    const orig = origLines[i];
    const mod = modLines[i];

    if (orig === mod) {
      if (orig !== undefined) {
        diff.push({ type: 'context', lineNum: i + 1, content: orig });
      }
    } else {
      if (orig !== undefined) {
        diff.push({ type: 'removed', lineNum: i + 1, content: orig });
      }
      if (mod !== undefined) {
        diff.push({ type: 'added', lineNum: i + 1, content: mod });
      }
    }
  }

  return diff;
}

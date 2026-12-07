/* A small Markdown renderer, enough for lesson pages, with no build step.
 * Supports: # headings, paragraphs, - and 1. lists, > quotes, ``` code,
 * | tables |, --- rules, **bold**, *italic*, `code`, [links](url),
 * and callouts: a quote starting with "> **Note:**", "> **Tip:**" or
 * "> **To fill in:**" gets its own colour.
 */
(function () {
  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function inline(s) {
    s = esc(s);
    const codes = [];
    s = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
      const safe = /^(https?:|mailto:|portal:|#|\.{0,2}\/|[a-z0-9-]+\.html)/i.test(u) ? u : '#';
      const ext = /^https?:/i.test(safe) ? ' target="_blank" rel="noopener"' : '';
      return `<a href="${safe}"${ext}>${t}</a>`;
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
    s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[+i]}</code>`);
    return s;
  }
  function slug(t) {
    return t.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function render(md) {
    const lines = md.replace(/\r/g, '').split('\n');
    const out = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (/^\s*$/.test(line)) { i++; continue; }
      if (/^```/.test(line)) {
        const buf = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
        i++; out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`); continue;
      }
      let m = line.match(/^(#{1,4})\s+(.*)$/);
      if (m) {
        const lvl = m[1].length, html = inline(m[2]);
        out.push(`<h${lvl} id="${slug(m[2])}">${html}</h${lvl}>`); i++; continue;
      }
      if (/^---+\s*$/.test(line)) { out.push('<hr>'); i++; continue; }
      if (/^>/.test(line)) {
        const buf = [];
        while (i < lines.length && /^>/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
        const body = buf.join('\n');
        const ans = body.match(/^\*\*(Sample answer|Answer|Show[^*]*):?\*\*\s*/i);
        if (ans) { out.push(`<details class="answer"><summary>${ans[1].startsWith('Show') ? inline(ans[1]) : 'Show a sample answer'}</summary>${render(body.slice(ans[0].length))}</details>`); continue; }
        let cls = 'callout';
        if (/^\*\*Tip:?\*\*/.test(body)) cls += ' tip';
        else if (/^\*\*To fill in:?\*\*/i.test(body)) cls += ' fill';
        else if (/^\*\*(Caution|Warning):?\*\*/.test(body)) cls += ' warn';
        out.push(`<aside class="${cls}">${render(body)}</aside>`); continue;
      }
      if (/^\|/.test(line)) {
        const rows = [];
        while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
        const cells = r => r.replace(/^\||\|\s*$/g, '').split('|').map(c => c.trim());
        const head = cells(rows[0]);
        const body = rows.slice(/^\|[\s:|-]+\|?\s*$/.test(rows[1] || '') ? 2 : 1);
        out.push('<div class="table-wrap"><table><thead><tr>' + head.map(h => `<th>${inline(h)}</th>`).join('') +
          '</tr></thead><tbody>' + body.map(r => '<tr>' + cells(r).map(c => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') +
          '</tbody></table></div>');
        continue;
      }
      if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
        const ordered = /^\s*\d+\./.test(line);
        const items = [];
        while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
          let item = lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, '');
          while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i])) item += ' ' + lines[i++].trim();
          const box = item.match(/^\[( |x)\]\s+(.*)$/i);
          items.push(box ? `<li class="check"><label><input type="checkbox" data-check="${slug(box[2]).slice(0, 60)}"${box[1] !== ' ' ? ' checked' : ''}> ${inline(box[2])}</label></li>` : `<li>${inline(item)}</li>`);
        }
        out.push(ordered ? `<ol>${items.join('')}</ol>` : `<ul>${items.join('')}</ul>`); continue;
      }
      const buf = [];
      while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^(#{1,4}\s|```|>|\||---+\s*$|\s*([-*]|\d+\.)\s+)/.test(lines[i])) buf.push(lines[i++]);
      out.push(`<p>${inline(buf.join(' '))}</p>`);
    }
    return out.join('\n');
  }
  window.Markdown = { render, slug, esc };
})();
